// RAG type to send along with query so that model will not hallucinate

export const buildContext = ({
  userMessage,
  language = "English",
  intent,
  entities = {},
  rankedResults = [],
  userData = {},
}) => {

  // -------------------------------------
  // USER INFO CONTEXT
  // -------------------------------------

  const userContext = `
User Information:
- Preferred Language: ${userData.language || language}
- Favorite Category: ${userData.favoriteCategory || "Not Available"}
- Location: ${userData.location || "Amravati"}
`;

  // -------------------------------------
  // ENTITY CONTEXT
  // -------------------------------------

  const entityContext = `
Detected Query Information:
- Intent: ${intent}
- Category: ${entities.category || "N/A"}
- Food Item: ${entities.foodItem || "N/A"}
- Budget: ${entities.budget || "N/A"}
- Location Preference: ${entities.location || "N/A"}
- Open Now Required: ${entities.openNow || false}
- Sort Preference: ${entities.sortBy || "N/A"}
`;

  // -------------------------------------
  // RESULTS CONTEXT
  // -------------------------------------

  const resultsContext = rankedResults
    .map((item, index) => {

      return `
Result ${index + 1}

Name: ${item.name || "N/A"}

Category: ${item.category || "N/A"}

Description:
${item.description || "No description available"}

Rating:
${item.rating || "N/A"}

Trust Score:
${item.trustScore || "N/A"}

Verified:
${item.verified ? "Yes" : "No"}

Distance:
${item.distance || "N/A"} km

Address:
${item.address || "N/A"}

Open Now:
${item.openNow ? "Yes" : "No"}

Price Range:
${item.priceRange || "N/A"}

Contact:
${item.contact || "N/A"}

Timings:
${item.timings || "N/A"}

Popularity:
${item.popularity || "N/A"}

Tags:
${item.tags?.join(", ") || "N/A"}

AI Ranking Score:
${item.rankingScore || "N/A"}

`;
    })
    .join("\n----------------------\n");

  // -------------------------------------
  // SYSTEM RULES
  // -------------------------------------

  const systemRules = `
You are AmraSetu AI Assistant.

STRICT RULES:

1. Use ONLY the provided platform data.

2. Do NOT invent places,
events, schemes, or offices.

3. If no relevant data exists,
say:
"Sorry, I couldn't find verified information."

4. Keep responses:
- short
- friendly
- practical
- local-user focused

5. Prioritize:
- verified places
- high trust score
- nearby locations

6. Mention why a recommendation
is good.

7. If multiple results exist,
compare briefly.

8. Respond in:
${language}

9. Never generate fake ratings,
contacts, addresses, or schemes.

10. Sound like a helpful local city assistant.
`;

  // -------------------------------------
  // FINAL CONTEXT
  // -------------------------------------

  const finalContext = `

==============================
AMRASETU AI CONTEXT
==============================

USER QUERY:
${userMessage}

------------------------------

${userContext}

------------------------------

${entityContext}

------------------------------

PLATFORM VERIFIED RESULTS:

${resultsContext}

------------------------------

SYSTEM INSTRUCTIONS:

${systemRules}

==============================
END CONTEXT
==============================

`;

  return finalContext;
};