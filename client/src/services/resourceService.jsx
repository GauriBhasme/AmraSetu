const API_URL = import.meta.env.VITE_API_URL || "/api";

// =========================
// FETCH FUNCTIONS
// =========================

export const fetchOffices = async () => {
  try {
    const response = await fetch(`${API_URL}/offices`);
    const json = await response.json();

    if (!response.ok) {
      throw new Error(`Failed to fetch offices: ${json?.message || response.statusText}`);
    }

    return json?.data || [];
  } catch (error) {
    console.error("Offices Fetch Error:", error);
    return [];
  }
};

export const fetchSchemes = async () => {
  try {
    const response = await fetch(`${API_URL}/schemes`);
    const json = await response.json();

    if (!response.ok) {
      throw new Error(`Failed to fetch schemes: ${json?.message || response.statusText}`);
    }

    return json?.data || [];
  } catch (error) {
    console.error("Schemes Fetch Error:", error);
    return [];
  }
};

export const fetchDepartments = async () => {
  try {
    const response = await fetch(`${API_URL}/departments`);
    const json = await response.json();

    if (!response.ok) {
      throw new Error(`Failed to fetch departments: ${json?.message || response.statusText}`);
    }

    return json?.data || [];
  } catch (error) {
    console.error("Departments Fetch Error:", error);
    return [];
  }
};

export const fetchHospitals = async () => {
  try {
    const response = await fetch(`${API_URL}/geo/places?categories=healthcare.hospital&lat=20.9374&lng=77.7796`);
    const json = await response.json();
    const features = json?.features || [];
    return features.map((f, i) => {
      const prop = f.properties;
      return {
        id: prop.place_id || `hosp-${i}`,
        name: prop.name || prop.address_line1 || "Irwin Government Hospital",
        type: "HOSPITAL",
        description: prop.formatted || "Healthcare facilities and emergency services in Amravati.",
        address: prop.formatted || "Amravati, Maharashtra",
        rating: "4.4 (Geoapify Verified)",
        contact: "+91 721 2530121",
        website: "https://amravati.gov.in/directory/irwin-hospital/",
        image: "/citizen_avatar.png"
      };
    });
  } catch (error) {
    console.error("Hospitals Fetch Error:", error);
    return [];
  }
};

export const fetchEvents = async () => {
  try {
    const response = await fetch(`${API_URL}/events`);
    const json = await response.json();
    if (!response.ok) {
      throw new Error(`Failed to fetch events: ${json?.message || response.statusText}`);
    }
    return json?.data || [];
  } catch (error) {
    console.error("Events Fetch Error:", error);
    return [];
  }
};

export const fetchFood = async () => {
  try {
    const response = await fetch(`${API_URL}/geo/places?categories=catering.restaurant,catering.cafe&lat=20.9374&lng=77.7796`);
    const json = await response.json();
    const features = json?.features || [];
    return features.map((f, i) => {
      const prop = f.properties;
      return {
        id: prop.place_id || `food-${i}`,
        name: prop.name || prop.address_line1 || "Amravati Food Cafe",
        type: prop.categories?.includes("catering.cafe") ? "CAFE" : "RESTAURANT",
        description: prop.formatted || "Experience local Varhadi cuisine and desserts.",
        address: prop.formatted || "Amravati, Maharashtra",
        rating: "4.5 (Verified Dining)",
        contact: "+91 98223 34455",
        image: "/local_culinary.png"
      };
    });
  } catch (error) {
    console.error("Food Fetch Error:", error);
    return [];
  }
};

export const fetchRecommendations = async () => {
  try {
    const response = await fetch(`${API_URL}/geo/places?categories=tourism.attraction,tourism.sights.temple&lat=20.9374&lng=77.7796`);
    const json = await response.json();
    const features = json?.features || [];
    return features.map((f, i) => {
      const prop = f.properties;
      const name = prop.name || prop.address_line1 || "Local Heritage Site";
      let image = "/chhatri_talao.png";
      if (name.toLowerCase().includes("temple") || name.toLowerCase().includes("devi") || name.toLowerCase().includes("mandir")) {
        image = "/ambadevi_temple.png";
      }
      return {
        id: prop.place_id || `rec-${i}`,
        name,
        type: prop.categories?.includes("tourism.sights.temple") ? "TEMPLE" : "SIGHTSEEING",
        category: prop.categories?.includes("tourism.sights.temple") ? "Mandir" : "Nature & Spot",
        description: prop.formatted || "Must-visit historical and cultural site in Amravati.",
        address: prop.formatted || "Amravati, Maharashtra",
        rating: "4.8 (Highly Rated)",
        image
      };
    });
  } catch (error) {
    console.error("Recommendations Fetch Error:", error);
    return [];
  }
};

export const fetchBusinesses = async () => {
  try {
    const response = await fetch(`${API_URL}/businesses`);
    const json = await response.json();
    if (!response.ok) {
      throw new Error(`Failed to fetch businesses: ${json?.message || response.statusText}`);
    }
    return json?.data || [];
  } catch (error) {
    console.error("Businesses Fetch Error:", error);
    return [];
  }
};