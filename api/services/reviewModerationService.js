import { supabaseAdmin } from "../config/supabase.js";
import axios from "axios";

/**
 * Calculates user trust score dynamically (0 - 100).
 */
export const calculateUserTrustScore = async (user) => {
  let score = 30; // base trust score

  if (!user) return score;

  // 1. Email Verification (+10)
  if (user.email) {
    score += 10;
  }

  // 2. Phone Verification (+15)
  if (user.phone_number && user.phone_number.trim().length > 0) {
    score += 15;
  }

  // 3. Profile Photo / Avatar (+5)
  if (user.avatar_url && user.avatar_url.trim().length > 0) {
    score += 5;
  }

  // 4. Account Age (+10)
  if (user.created_at) {
    const ageInDays = (new Date() - new Date(user.created_at)) / (1000 * 60 * 60 * 24);
    if (ageInDays > 30) {
      score += 10;
    } else if (ageInDays > 7) {
      score += 5;
    }
  }

  // 5. Review History (+20 max, penalties for rejections)
  try {
    const { data: userReviews } = await supabaseAdmin
      .from("feedback")
      .select("comment")
      .eq("user_id", user.id);

    if (userReviews && userReviews.length > 0) {
      let approvedCount = 0;
      let rejectedCount = 0;

      userReviews.forEach((rev) => {
        try {
          if (rev.comment && rev.comment.startsWith("{") && rev.comment.endsWith("}")) {
            const parsed = JSON.parse(rev.comment);
            const status = parsed.moderation?.status || "approved";
            if (status === "approved") {
              approvedCount++;
            } else if (status === "rejected") {
              rejectedCount++;
            }
          } else {
            approvedCount++;
          }
        } catch (e) {
          approvedCount++;
        }
      });

      // Add score for approved reviews
      score += Math.min(approvedCount * 5, 20);

      // Penalize for rejected reviews (-20 per rejection)
      score -= rejectedCount * 20;
    }
  } catch (e) {
    console.error("Error reading user review history for trust score:", e.message);
  }

  // Clamp score between 0 and 100
  return Math.min(Math.max(score, 0), 100);
};

/**
 * Moderates a review by checking similarity, user behavior, and calling Gemini for text analysis.
 */
export const moderateReview = async (reviewText, userId, businessId) => {
  const cleanText = (reviewText || "").trim();
  if (!cleanText) {
    return {
      riskScore: 100,
      status: "rejected",
      details: {
        toxicity: 0,
        spamProbability: 100,
        similarity: 0,
        userRisk: 100,
        reasoning: "Empty review comment.",
      },
    };
  }

  // 1. Fetch User Details & Calculate Trust Score
  let userTrustScore = 30;
  let isNewAccount = false;
  try {
    const { data: user } = await supabaseAdmin
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (user) {
      userTrustScore = await calculateUserTrustScore(user);
      if (user.created_at) {
        const ageInHrs = (new Date() - new Date(user.created_at)) / (1000 * 60 * 60);
        if (ageInHrs < 1) {
          isNewAccount = true;
        }
      }
    }
  } catch (err) {
    console.error("Error fetching user for moderation:", err.message);
  }

  // 2. Similarity Check (Copy-Paste / Duplicate Detection)
  let similarityScore = 0;
  try {
    const { data: recentReviews } = await supabaseAdmin
      .from("feedback")
      .select("comment, user_id")
      .limit(100);

    if (recentReviews) {
      let matchCount = 0;
      recentReviews.forEach((rev) => {
        let text = rev.comment;
        try {
          if (rev.comment && rev.comment.startsWith("{") && rev.comment.endsWith("}")) {
            const parsed = JSON.parse(rev.comment);
            text = parsed.comment || parsed.reviewText || "";
          }
        } catch (e) {}

        if (text && text.trim().toLowerCase() === cleanText.toLowerCase()) {
          matchCount++;
        }
      });

      if (matchCount >= 2) {
        similarityScore = 100; // Exact text duplicate found multiple times
      } else if (matchCount === 1) {
        similarityScore = 50; // Text duplicates once
      }
    }
  } catch (err) {
    console.error("Similarity check error:", err.message);
  }

  // 3. Behavioral Check (Posting Clusters)
  let behavioralPenalty = 0;
  try {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { data: recentUserReviews } = await supabaseAdmin
      .from("feedback")
      .select("id")
      .eq("user_id", userId)
      .gt("created_at", oneHourAgo);

    if (recentUserReviews && recentUserReviews.length >= 3) {
      behavioralPenalty += 50; // Too many reviews in 1 hour
    }
    if (isNewAccount) {
      behavioralPenalty += 30; // Instant posting from brand new account
    }
  } catch (err) {
    console.error("Behavioral check error:", err.message);
  }

  // Calculate User Risk Part
  const userRisk = Math.min(100, Math.max(0, (100 - userTrustScore) + behavioralPenalty));

  // 4. Content AI Check via Gemini
  let toxicity = 0;
  let spamProbability = 0;
  let contextMismatch = 0;
  let reasoning = "Automated rules evaluation.";

  let businessName = "Local Hub";
  let businessCategory = "General";

  if (businessId) {
    try {
      const { data: biz } = await supabaseAdmin
        .from("businesses")
        .select("name,category")
        .eq("id", businessId)
        .maybeSingle();
      if (biz) {
        businessName = biz.name;
        businessCategory = biz.category;
      }
    } catch (err) {
      console.error("Business info retrieval error for moderation:", err.message);
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const prompt = `
Analyze the following user review submitted for a business named "${businessName}" under the category "${businessCategory}".

Review content: "${cleanText}"

Determine:
1. "toxicity": (number 0 to 100) indicating abuse, slurs, profanity, threats, hate speech.
2. "spamProbability": (number 0 to 100) indicating exaggerated positivity, copy-paste templates, marketing pitch, AI-generated wording, generic phrases ("Amazing", "Great" without any detail).
3. "contextMismatch": (number 0 or 100) indicating if the review is completely irrelevant to "${businessCategory}" (e.g. discussing mobile batteries in a restaurant review, or hotel rooms in a clinic review).
4. "reasoning": (string) brief, 1-sentence reason for your scoring.

Response format MUST be a valid JSON object matching this schema:
{
  "toxicity": 0,
  "spamProbability": 0,
  "contextMismatch": 0,
  "reasoning": "Genuine customer review."
}
`;

    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
          },
        },
        { timeout: 5000 }
      );

      const responseText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (responseText) {
        const parsed = JSON.parse(responseText.trim());
        toxicity = parsed.toxicity || 0;
        spamProbability = parsed.spamProbability || 0;
        contextMismatch = parsed.contextMismatch || 0;
        reasoning = parsed.reasoning || "AI checked successfully.";
      }
    } catch (err) {
      console.error("Gemini AI check failed, falling back to keywords:", err.message);
      // Basic keyword fallbacks for safety
      const badWords = ["abuse", "fake", "buy", "sell", "cryptocurrency", "casino", "poker", "porn", "shit", "fuck", "bitch"];
      const lowerText = cleanText.toLowerCase();
      badWords.forEach((word) => {
        if (lowerText.includes(word)) {
          toxicity = 80;
        }
      });
      reasoning = "Rule-based fallback check executed.";
    }
  }

  // Combine spam & context mismatch
  const finalSpamProbability = Math.max(spamProbability, contextMismatch);

  // 5. Final Risk Score Calculation
  const riskScore = Math.round(
    (toxicity * 0.3) +
    (finalSpamProbability * 0.3) +
    (similarityScore * 0.2) +
    (userRisk * 0.2)
  );

  // Decision Logic
  let status = "approved";
  if (riskScore > 60) {
    status = "rejected";
    reasoning = `Auto Rejected: ${reasoning} (Risk Score: ${riskScore}%)`;
  } else if (riskScore > 30) {
    status = "pending_moderation";
    reasoning = `Flagged for Human Review: ${reasoning} (Risk Score: ${riskScore}%)`;
  } else {
    reasoning = `Auto Approved: ${reasoning}`;
  }

  return {
    riskScore,
    status,
    details: {
      toxicity,
      spamProbability: finalSpamProbability,
      similarity: similarityScore,
      userRisk,
      reasoning,
    },
  };
};
