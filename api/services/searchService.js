import Place from "../models/Place.js";
import Event from "../models/Event.js";
import Scheme from "../models/Scheme.js";
import Business from "../models/Business.js";
import GovernmentOffice from "../models/GovernmentOffice.js";

/**
 * Universal Search Service
 */

export const searchData = async ({
  intent,
  entities,
  userMessage,
}) => {

  try {

    // -----------------------------------
    // FOOD / RESTAURANTS
    // -----------------------------------

    if (
      intent === "food_search"
    ) {

      const query = {

        category: "food",
      };

      // food item search
      if (entities.foodItem) {

        query.$or = [

          {
            name: {
              $regex:
                entities.foodItem,
              $options: "i",
            },
          },

          {
            tags: {
              $regex:
                entities.foodItem,
              $options: "i",
            },
          },

          {
            description: {
              $regex:
                entities.foodItem,
              $options: "i",
            },
          },
        ];
      }

      // open now
      if (entities.openNow) {
        query.openNow = true;
      }

      // verified only
      query.verified = true;

      const results =
        await Business.find(query)
          .limit(20);

      return results;
    }

    // -----------------------------------
    // HEALTHCARE SEARCH
    // -----------------------------------

    if (
      intent === "healthcare_search"
    ) {

      const query = {
        category: "healthcare",
      };

      if (entities.openNow) {
        query.openNow = true;
      }

      const results =
        await Place.find(query)
          .limit(20);

      return results;
    }

    // -----------------------------------
    // GOVERNMENT SCHEMES
    // -----------------------------------

    if (
      intent === "government_scheme"
    ) {

      const query = {};

      // scheme type
      if (entities.schemeType) {

        query.targetAudience =
          entities.schemeType;
      }

      const results =
        await Scheme.find(query)
          .limit(20);

      return results;
    }

    // -----------------------------------
    // GOVERNMENT OFFICES
    // -----------------------------------

    if (
      intent === "government_office"
    ) {

      const query = {};

      // department search
      if (
        entities.governmentDepartment
      ) {

        query.department = {
          $regex:
            entities.governmentDepartment,

          $options: "i",
        };
      }

      const results =
        await GovernmentOffice.find(query)
          .limit(20);

      return results;
    }

    // -----------------------------------
    // EVENTS SEARCH
    // -----------------------------------

    if (
      intent === "event_search"
    ) {

      const query = {};

      // event type
      if (entities.eventType) {

        query.category =
          entities.eventType;
      }

      // future events only
      query.date = {
        $gte: new Date(),
      };

      const results =
        await Event.find(query)
          .limit(20);

      return results;
    }

    // -----------------------------------
    // GENERAL SEARCH
    // -----------------------------------

    // Search everywhere

    const [
      businesses,
      events,
      schemes,
      offices,
    ] = await Promise.all([

      Business.find({
        name: {
          $regex: userMessage,
          $options: "i",
        },
      }).limit(5),

      Event.find({
        title: {
          $regex: userMessage,
          $options: "i",
        },
      }).limit(5),

      Scheme.find({
        name: {
          $regex: userMessage,
          $options: "i",
        },
      }).limit(5),

      GovernmentOffice.find({
        name: {
          $regex: userMessage,
          $options: "i",
        },
      }).limit(5),
    ]);

    // merge all results
    return [
      ...businesses,
      ...events,
      ...schemes,
      ...offices,
    ];

  } catch (error) {

    console.log(
      "SEARCH SERVICE ERROR:",
      error
    );

    return [];
  }
};