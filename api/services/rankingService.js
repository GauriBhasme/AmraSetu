//5. rank retrieved results 
export const rankResults = ({
  results,
  userPreferences = {},
  entities = {},
}) => {

  // -----------------------------------
  // FILTER BAD/SPAM RESULTS
  // -----------------------------------

  const filteredResults =
    results.filter(item => {

      // remove highly suspicious data
      if (item.aiSpamScore > 70) {
        return false;
      }

      // remove banned listings
      if (item.isBlocked) {
        return false;
      }

      return true;
    });

  // -----------------------------------
  // CALCULATE SCORE
  // -----------------------------------

  const rankedResults =
    filteredResults.map(item => {

      let score = 0;

      // -------------------------
      // RATING SCORE
      // -------------------------

      if (item.rating) {
        score += item.rating * 20;
      }

      // -------------------------
      // TRUST SCORE
      // -------------------------

      if (item.trustScore) {
        score += item.trustScore * 2;
      }

      // -------------------------
      // VERIFIED BONUS
      // -------------------------

      if (item.verified) {
        score += 50;
      }

      // -------------------------
      // OPEN NOW BONUS
      // -------------------------

      if (
        entities.openNow &&
        item.openNow
      ) {
        score += 40;
      }

      // -------------------------
      // DISTANCE SCORING
      // smaller distance = better
      // -------------------------

      if (item.distance !== undefined) {

        // closer places get more score
        score += Math.max(
          0,
          100 - (item.distance * 10)
        );
      }

      // -------------------------
      // POPULARITY
      // -------------------------

      if (item.popularity) {
        score += item.popularity * 0.1;
      }

      // -------------------------
      // REVIEW COUNT
      // -------------------------

      if (item.reviewCount) {
        score += item.reviewCount * 0.05;
      }

      // -------------------------
      // USER PREFERENCE MATCHING
      // -------------------------

      // preferred category
      if (
        userPreferences.favoriteCategory &&
        item.category ===
        userPreferences.favoriteCategory
      ) {
        score += 40;
      }

      // preferred price
      if (
        userPreferences.pricePreference &&
        item.priceLevel ===
        userPreferences.pricePreference
      ) {
        score += 20;
      }

      // -------------------------
      // BUDGET MATCHING
      // -------------------------

      if (
        entities.budget &&
        item.averageCost
      ) {

        if (
          item.averageCost <=
          entities.budget
        ) {
          score += 35;
        }
        else {

          // penalty if over budget
          score -= 25;
        }
      }

      // -------------------------
      // AI SPAM PENALTY
      // -------------------------

      if (item.aiSpamScore) {

        score -= item.aiSpamScore;
      }

      // -------------------------
      // QUALITY PENALTY
      // -------------------------

      if (
        item.rating &&
        item.rating < 2.5
      ) {
        score -= 50;
      }

      // -------------------------
      // FRESHNESS BONUS
      // -------------------------

      if (item.updatedAt) {

        const updatedDaysAgo =
          Math.floor(
            (
              new Date() -
              new Date(item.updatedAt)
            ) / (1000 * 60 * 60 * 24)
          );

        // recently updated data
        if (updatedDaysAgo < 7) {
          score += 20;
        }
      }

      // FINAL OBJECT
      return {
        ...item,
        rankingScore: Math.round(score)
      };

    });

  // -----------------------------------
  // SORT RESULTS
  // -----------------------------------

  rankedResults.sort(
    (a, b) =>
      b.rankingScore - a.rankingScore
  );

  // -----------------------------------
  // RETURN TOP RESULTS
  // -----------------------------------

  return rankedResults.slice(0, 10);
};