//GET THE PLACES YOU DESIRED 
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GEOAPIFY_KEY;
const BASE_URL = "https://api.geoapify.com/v2/places";

async function fetchPlaces(categories) {
  try {
    const url = `${BASE_URL}?categories=${categories}&filter=place:517c2d6e7f4e7d4040595e3c4f8d0b7f40&limit=50&apiKey=${API_KEY}`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    const data = await res.json();

    return data.features;
  } catch (err) {
    console.log("Geoapify Error:", err.message);
    return [];
  }
}

export async function getFood() {
  return fetchPlaces(
    "catering.restaurant,catering.cafe,accommodation.hotel,commercial.food_and_drink.coffee_and_tea"
  );
}

export async function getHospitals() {
  return fetchPlaces(
    "healthcare,healthcare.clinic_or_praxis,healthcare.hospital,healthcare.pharmacy"
  );
}

export async function getEvents() {
  return fetchPlaces(
    "activity,activity.community_center,activity.events_venue,activity.hackerspace,activity.sport_club"
  );
}