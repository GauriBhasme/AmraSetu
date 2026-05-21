import * as geo
from "../services/geoService.js";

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