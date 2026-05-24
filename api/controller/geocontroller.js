import * as geo from "../services/geoservice.js";

export const search=
async(req,res)=>{

const data=
await geo.geocode(
req.query.address
);

res.json(
data.data
);

};

export const nearby=
async(req,res)=>{

const data=
await geo.places(

req.query.lat,

req.query.lng,

req.query.categories

);

res.json(
data.data
);

};

export const directions=
async(req,res)=>{

const data=
await geo.route(

req.query.start,

req.query.end

);

res.json(
data.data
);

};

export const reverse=
async(req,res)=>{

const data=
await geo.reverse(

req.query.lat,

req.query.lng

);

res.json(
data.data
);

};

export const navigation =
async (req, res) => {
	try {
		const { userLat, userLng, officeLat, officeLng } = req.query;

		if (!userLat || !userLng || !officeLat || !officeLng) {
			return res.status(400).json({ success: false, message: "Missing required query parameters: userLat,userLng,officeLat,officeLng" });
		}

		// Build waypoints in Geoapify expected order: lat,lon
		const start = `${userLat},${userLng}`;
		const end = `${officeLat},${officeLng}`;

		const response = await geo.route(start, end);
		const data = response?.data || response;

		const feature = data?.features && data.features[0];
		if (!feature) {
			return res.status(404).json({ success: false, message: "No route found" });
		}

		const rawCoords = feature.geometry?.coordinates || [];
		const coords = [];

		if (feature.geometry?.type === "MultiLineString") {
			for (const segment of rawCoords) {
				for (const point of segment) {
					const [lon, lat] = point;
					coords.push([lat, lon]);
				}
			}
		} else if (feature.geometry?.type === "LineString") {
			for (const point of rawCoords) {
				const [lon, lat] = point;
				coords.push([lat, lon]);
			}
		}

		const distanceMeters = feature.properties?.distance ?? feature.properties?.length ?? 0;
		const durationSeconds = feature.properties?.time ?? feature.properties?.duration ?? 0;

		const result = {
			distanceMeters,
			distanceKm: distanceMeters ? Math.round((distanceMeters / 1000) * 100) / 100 : 0,
			durationSeconds,
			durationMin: durationSeconds ? Math.round(durationSeconds / 60) : 0,
			geometry: coords,
			summary: feature.properties?.description || feature.properties?.summary || "Driving route",
		};

		return res.json({ success: true, data: result });
	} catch (err) {
		console.error("Navigation error:", err?.message || err);
		return res.status(500).json({ success: false, message: err?.message || "Routing failed" });
	}
};