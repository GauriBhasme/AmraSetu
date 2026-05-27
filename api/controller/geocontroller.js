import * as geo from "../services/geoservice.js";

// SEARCH
export const search = async (req, res) => {
  try {
    const data = await geo.geocode(
      req.query.address
    );

    res.json(data.data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Search failed",
    });
  }
};

// NEARBY PLACES
export const nearby = async (req, res) => {
  try {
    const data = await geo.places(
      req.query.lat,
      req.query.lng,
      req.query.categories
    );

    res.json(data.data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Nearby places failed",
    });
  }
};

// ROUTES
export const directions = async (req, res) => {
  try {
    const data = await geo.route(
      req.query.start,
      req.query.end
    );

    res.json(data.data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Directions failed",
    });
  }
};

// REVERSE
export const reverse = async (req, res) => {
  try {
    const data = await geo.reverse(
      req.query.lat,
      req.query.lng
    );

    res.json(data.data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Reverse geocode failed",
    });
  }
};

// NAVIGATION
export const navigation = async (
  req,
  res
) => {
  try {
    const {
      userLat,
      userLng,
      officeLat,
      officeLng,
    } = req.query;

    if (
      !userLat ||
      !userLng ||
      !officeLat ||
      !officeLng
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required parameters",
      });
    }

    const start = `${userLat},${userLng}`;
    const end = `${officeLat},${officeLng}`;

    const response = await geo.route(
      start,
      end
    );

    const data =
      response?.data || response;

    const feature =
      data?.features?.[0];

    if (!feature) {
      return res.status(404).json({
        success: false,
        message: "No route found",
      });
    }

    const rawCoords =
      feature.geometry?.coordinates ||
      [];

    const coords = [];

    if (
      feature.geometry?.type ===
      "MultiLineString"
    ) {
      for (const segment of rawCoords) {
        for (const point of segment) {
          const [lon, lat] = point;
          coords.push([lat, lon]);
        }
      }
    } else if (
      feature.geometry?.type ===
      "LineString"
    ) {
      for (const point of rawCoords) {
        const [lon, lat] = point;
        coords.push([lat, lon]);
      }
    }

    const distanceMeters =
      feature.properties?.distance || 0;

    const durationSeconds =
      feature.properties?.time || 0;

    const result = {
      distanceMeters,
      distanceKm:
        Math.round(
          (distanceMeters / 1000) * 100
        ) / 100,
      durationSeconds,
      durationMin:
        Math.round(durationSeconds / 60),
      geometry: coords,
    };

    return res.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Navigation failed",
    });
  }
};