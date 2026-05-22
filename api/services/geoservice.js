import axios from "axios";

const KEY=
process.env.GEOAPIFY_KEY;

export const geocode=
(address)=>
axios.get(
"https://api.geoapify.com/v1/geocode/search",
{
params:{
text:address,
apiKey:KEY
}
}
);

export const reverse=
(lat,lng)=>
axios.get(
"https://api.geoapify.com/v1/geocode/reverse",
{
params:{
lat,
lon:lng,
apiKey:KEY
}
}
);

export const places=
(lat,lng,categories = "commercial")=>{

return axios.get(
"https://api.geoapify.com/v2/places",
{
params:{

categories,

filter:
`circle:${lng},${lat},5000`,

limit:20,

apiKey:KEY

}
}

);

};

export const route=
(
start,
end
)=>

axios.get(

"https://api.geoapify.com/v1/routing",

{
params:{

waypoints:
`${start}|${end}`,

mode:
"drive",

apiKey:
KEY

}

}

);