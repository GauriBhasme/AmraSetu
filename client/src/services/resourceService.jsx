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
    const response = await fetch(`${API_URL}/hospitals`);

    if (!response.ok) {
      throw new Error("Failed to fetch hospitals");
    }

    return await response.json();
  } catch (error) {
    console.error("Hospitals Fetch Error:", error);
    return [];
  }
};

export const fetchEvents = async () => {
  try {
    const response = await fetch(`${API_URL}/events`);

    if (!response.ok) {
      throw new Error("Failed to fetch events");
    }

    return await response.json();
  } catch (error) {
    console.error("Events Fetch Error:", error);
    return [];
  }
};

export const fetchFood = async () => {
  try {
    const response = await fetch(`${API_URL}/food`);

    if (!response.ok) {
      throw new Error("Failed to fetch food");
    }

    return await response.json();
  } catch (error) {
    console.error("Food Fetch Error:", error);
    return [];
  }
};

export const fetchRecommendations = async () => {
  try {
    const response = await fetch(`${API_URL}/recommendations`);

    if (!response.ok) {
      throw new Error("Failed to fetch recommendations");
    }

    return await response.json();
  } catch (error) {
    console.error("Recommendations Fetch Error:", error);
    return [];
  }
};