//******************* FETCH DATA FROM API ON HOME AND FROM DB ALSO **************** */
const API_URL = import.meta.env.VITE_API_URL || "/api";
// FETCH FUNCTIONS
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

const HOSPITAL_IMAGES = [
  "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504813184591-015556c5c522?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1538108149393-fdfd812903b8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80",
];

const CLINIC_IMAGES = [
  "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80",
];

const PHARMACY_IMAGES = [
  "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80",
];

const RESTAURANT_IMAGES = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
];

const CAFE_IMAGES = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
];

const SWEETS_BAKERY_IMAGES = [
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
];

const FAST_FOOD_IMAGES = [
  "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
];

export const fetchHospitals = async (lat = 20.9374, lng = 77.7796) => {
  try {
    const response = await fetch(`${API_URL}/geo/places?categories=healthcare.hospital&lat=${lat}&lng=${lng}`);
    const json = await response.json();
    const features = json?.features || [];
    return features.map((f, i) => {
      const prop = f.properties;
      const name = prop.name || prop.address_line1 || "Irwin Government Hospital";
      const key = prop.place_id || name;

      let hash = 0;
      for (let j = 0; j < key.length; j++) {
        hash = key.charCodeAt(j) + ((hash << 5) - hash);
      }
      const idx = Math.abs(hash);

      let imageList = HOSPITAL_IMAGES;
      if (name.toLowerCase().includes("pharmacy") || name.toLowerCase().includes("medical")) {
        imageList = PHARMACY_IMAGES;
      } else if (name.toLowerCase().includes("clinic") || name.toLowerCase().includes("dispensary")) {
        imageList = CLINIC_IMAGES;
      }
      
      const image = imageList[idx % imageList.length];
      
      return {
        id: prop.place_id || `hosp-${i}`,
        name,
        type: "HOSPITAL",
        description: prop.formatted || "Healthcare facilities and emergency services in Amravati.",
        address: prop.formatted || "Amravati, Maharashtra",
        rating: "4.4 (Geoapify Verified)",
        contact: "+91 721 2530121",
        website: "https://amravati.gov.in/directory/irwin-hospital/",
        image,
        geometry: f.geometry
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

export const fetchFood = async (lat = 20.9374, lng = 77.7796) => {
  try {
    const response = await fetch(`${API_URL}/geo/places?categories=catering.restaurant,catering.cafe&lat=${lat}&lng=${lng}`);
    const json = await response.json();
    const features = json?.features || [];
    return features.map((f, i) => {
      const prop = f.properties;
      const name = prop.name || prop.address_line1 || "Amravati Food Cafe";
      const key = prop.place_id || name;

      let hash = 0;
      for (let j = 0; j < key.length; j++) {
        hash = key.charCodeAt(j) + ((hash << 5) - hash);
      }
      const idx = Math.abs(hash);

      let imageList = RESTAURANT_IMAGES;
      if (prop.categories?.includes("catering.cafe") || name.toLowerCase().includes("cafe") || name.toLowerCase().includes("coffee")) {
        imageList = CAFE_IMAGES;
      } else if (name.toLowerCase().includes("bakery") || name.toLowerCase().includes("sweets") || name.toLowerCase().includes("cake") || name.toLowerCase().includes("mithai")) {
        imageList = SWEETS_BAKERY_IMAGES;
      } else if (name.toLowerCase().includes("fast food") || name.toLowerCase().includes("burger") || name.toLowerCase().includes("pizza") || name.toLowerCase().includes("sandwich")) {
        imageList = FAST_FOOD_IMAGES;
      }
      
      const image = imageList[idx % imageList.length];
      
      return {
        id: prop.place_id || `food-${i}`,
        name,
        type: prop.categories?.includes("catering.cafe") ? "CAFE" : "RESTAURANT",
        description: prop.formatted || "Experience local Varhadi cuisine and desserts.",
        address: prop.formatted || "Amravati, Maharashtra",
        rating: "4.5 (Verified Dining)",
        contact: "+91 98223 34455",
        image,
        geometry: f.geometry
      };
    });
  } catch (error) {
    console.error("Food Fetch Error:", error);
    return [];
  }
};

export const fetchRecommendations = async (lat = 20.9374, lng = 77.7796) => {
  try {
    const response = await fetch(`${API_URL}/geo/places?categories=tourism.attraction,tourism.sights.temple&lat=${lat}&lng=${lng}`);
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
        image,
        geometry: f.geometry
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

// Local Amravati Hospitals Data
export const amravatiHospitals = [
  {
    id: "hosp-1",
    name: "Irwin District General Hospital",
    description: "Primary government hospital in Amravati providing 24/7 accident & emergency trauma care, outpatient departments, diagnostic imaging, and free generic medicine distribution for citizens.",
    contact: "0721-2562012",
    address: "Morshi Road, Irwin Square, Amravati, Maharashtra 444601",
    type: "Government / General",
    workingHours: "24 Hours Open",
    website: "https://amravati.gov.in/service/general-hospital-amravati/",
    rating: "4.1 (1.8k+ Reviews)",
    latitude: 20.9388,
    longitude: 77.7554,
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hosp-2",
    name: "Super Specialty Hospital",
    description: "State-funded super specialty tertiary healthcare center providing advanced care in cardiology, cardiovascular surgery, neurology, nephrology, and state-of-the-art dialysis facilities.",
    contact: "0721-2662056",
    address: "Near PDMC Campus, Morshi Road, Amravati, Maharashtra 444603",
    type: "Government / Specialty Care",
    workingHours: "09:00 AM - 06:00 PM (Emergency 24/7)",
    rating: "4.4 (950+ Reviews)",
    latitude: 20.9525,
    longitude: 77.7610,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hosp-3",
    name: "Dr. Panjabrao Deshmukh Memorial Medical College & Hospital (PDMC)",
    description: "A large-scale charitable trust-run medical college hospital offering affordable multi-specialty care, intensive care units (ICU), diagnostic labs, and dedicated maternity wards.",
    contact: "0721-2662323",
    address: "Shivaji Nagar, Morshi Road, Amravati, Maharashtra 444603",
    type: "Charitable Trust / Multi-Specialty",
    workingHours: "24 Hours Open",
    website: "http://vspmdhec.org/pdmc/",
    rating: "4.2 (2.4k+ Reviews)",
    latitude: 20.9515,
    longitude: 77.7592,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80"
  }
];

// Local Amravati Restaurants / Food Data
export const amravatiFood = [
  {
    id: "food-1",
    name: "Hotel Grand Mehfil - The Spice Kitchen",
    description: "A premier multi-cuisine restaurant specializing in rich Varhadi flavors, authentic Maharashtrian thali, and traditional tandoori dishes in a premium, family-friendly dining environment.",
    contact: "0721-2560700",
    address: "Camp Road, near Maltekdi, Amravati, Maharashtra 444602",
    type: "Premium / Multi-Cuisine",
    workingHours: "11:00 AM - 11:00 PM",
    rating: "4.5 (3.2k+ Reviews)",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
    latitude: 20.9438,
    longitude: 77.7602
  },
  {
    id: "food-2",
    name: "Amravati Saoji Bhojnalaya",
    description: "A famous local culinary spot renowned for serving the authentic, ultra-spicy Nagpur/Varhadi Saoji style non-veg and veg curries, traditionally slow-cooked with proprietary hand-ground spices, served with hot bhakris.",
    contact: "+91 98450 12345",
    address: "Rajapeth Square, Badnera Road, Amravati, Maharashtra 444601",
    type: "Casual Dining / Saoji Spices",
    workingHours: "12:00 PM - 04:00 PM, 07:00 PM - 11:00 PM",
    rating: "4.3 (780+ Reviews)",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80",
    latitude: 20.9234,
    longitude: 77.7538
  },
  {
    id: "food-3",
    name: "Durga Vihar & Sweets",
    description: "A popular, historic vegetarian eatery in the heart of the old city, serving freshly fried samosas, spicy kachoris, custom pav bhaji, local street food snacks, and classic Indian sweets.",
    contact: "0721-2574052",
    address: "Shyam Chowk, Amravati, Maharashtra 444601",
    type: "Vegetarian / Street Food",
    workingHours: "08:00 AM - 10:00 PM",
    rating: "4.0 (1.2k+ Reviews)",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    latitude: 20.9312,
    longitude: 77.7582
  }
];

// Local Amravati Events Data
export const amravatiEvents = [
  {
    id: "event-1",
    name: "Amravati Cultural Fest 2026",
    description: "A grand state-supported annual cultural festival celebrating local art forms, classical music, traditional dance dramas, regional craft bazaars, and extensive food courts showcasing Varhadi and Saoji delicacies.",
    date: "May 25 - May 28, 2026",
    workingHours: "04:00 PM - 10:00 PM",
    address: "Science Score Ground, Camp Road, Amravati, Maharashtra 444602",
    type: "Cultural Carnival / Festival",
    contact: "0721-2662235 (District Cultural Cell)",
    rating: "4.8 (Featured Today)",
    image: "/cultural_fest_banner.png",
    latitude: 20.9392,
    longitude: 77.7612
  },
  {
    id: "event-2",
    name: "Ambadevi Navratri Mahotsav",
    description: "The historical nine-day Navratri festival celebrated with deep devotional fervor at the ancient Shri Ambadevi Temple, featuring daily morning aartis, grand night processions, traditional Dandiya, and local fairgrounds.",
    date: "October 12 - October 20, 2026",
    workingHours: "05:00 AM - 11:30 PM",
    address: "Gandhi Chowk, Amravati, Maharashtra 444601",
    type: "Religious & Folk Festival",
    contact: "0721-2572132 (Shri Ambadevi Temple Trust)",
    rating: "4.9 (Grand Celebration)",
    latitude: 20.9308,
    longitude: 77.7562
  },
  {
    id: "event-3",
    name: "Melghat Tiger Reserve Monsoon Nature Camp",
    description: "An eco-tourism and wildlife awareness camp hosted in the lush green ranges of Melghat Tiger Reserve. Includes guided trekking, monsoon nature walks, forest photography workshops, and interaction sessions with native Korku tribal communities.",
    date: "July 01 - July 05, 2026",
    workingHours: "06:00 AM - 08:00 PM",
    address: "Chikhaldara Wildlife Range Office, Chikhaldara, District Amravati, Maharashtra 444807",
    type: "Eco-Tourism & Nature Camp",
    contact: "07223-220214 (Melghat Wildlife Office)",
    rating: "4.7 (Monsoon Special)",
    latitude: 21.4012,
    longitude: 77.3712
  }
];

// Local Amravati Government Offices Data
export const amravatiOffices = [
  {
    id: "office-1",
    name: "District Collector Office, Amravati",
    department: "Revenue & General Administration",
    description: "The administrative nerve center of Amravati District, responsible for land administration, revenue collections, law and order maintenance, disaster management, and implementation of state welfare programs.",
    contact: "0721-2662235 / collector.amravati@maharashtra.gov.in",
    address: "Camp Road, Near Maltekdi, Amravati, Maharashtra 444602",
    workingHours: "09:45 AM - 06:15 PM (Closed on Sundays & 2nd/4th Saturdays)",
    website: "https://amravati.gov.in",
    latitude: 20.9412,
    longitude: 77.7592
  },
  {
    id: "office-2",
    name: "Amravati Municipal Corporation (AMC) Headquarters",
    department: "Urban Development & Civil Services",
    description: "The governing civic body responsible for municipal services, urban planning, sanitation, road maintenance, public water supply, property tax collections, and local trade licenses in Amravati City.",
    contact: "0721-2573228 / amc.amravati@mpcb.gov.in",
    address: "Rajapeth Road, Near Railway Overbridge, Amravati, Maharashtra 444601",
    workingHours: "10:00 AM - 06:00 PM (Closed on Sundays & Saturdays)",
    website: "https://amravatimunicipalcorporation.co.in",
    latitude: 20.9238,
    longitude: 77.7554
  },
  {
    id: "office-3",
    name: "Police Commissioner Office, Amravati",
    department: "Home Affairs / Law & Order",
    description: "Headquarters of the Amravati City Police, overseeing law enforcement, traffic regulation, citizen safety protocols, passport verification, crime prevention, and emergency response operations.",
    contact: "0721-2551000 / cp.amravati@mahapolice.gov.in",
    address: "Camp Area, Near Irwin Hospital Square, Amravati, Maharashtra 444602",
    workingHours: "24 Hours (Citizen Service Desk 10:00 AM - 06:00 PM)",
    website: "https://amravaticitypolice.gov.in",
    latitude: 20.9392,
    longitude: 77.7562
  },
  {
    id: "office-4",
    name: "Tahsil Office, Amravati",
    department: "Land Records & Revenue Administration",
    description: "Sub-district revenue office managing local land records, crop surveys, caste certificate issues, income verification certificates, domicile registers, and local election administration.",
    contact: "0721-2662059",
    address: "Morshi Road, Near Irwin Chowk, Amravati, Maharashtra 444601",
    workingHours: "09:45 AM - 06:15 PM (Closed on Sundays & 2nd/4th Saturdays)",
    latitude: 20.9382,
    longitude: 77.7572
  },
  {
    id: "office-5",
    name: "Zilla Parishad Amravati HQ",
    department: "Rural Development & Panchayati Raj",
    description: "The rural local government body administering secondary education, rural healthcare centers (PHC), drinking water schemes, rural road networks, and agricultural extension services across Amravati district villages.",
    contact: "0721-2662241 / zp.amravati@maharashtra.gov.in",
    address: "Camp Road, Opposite Collectorate Office, Amravati, Maharashtra 444602",
    workingHours: "10:00 AM - 05:30 PM (Closed on Sundays)",
    latitude: 20.9415,
    longitude: 77.7589
  }
];

// Recommended Items Data matching image cards
export const amravatiRecommendations = [
  {
    id: "rec-1",
    name: "Shri Ambadevi Temple",
    category: "Religious / Historical",
    rating: "4.8 (2k+ Reviews)",
    image: "/ambadevi_temple.png",
    description: "A historical stone temple dedicated to Goddess Ambadevi, rich in ancient architectural carvings and pillars. Visited by Krishna and Rukmini according to legendary folk scriptures.",
    address: "Gandhi Chowk, Amravati, Maharashtra 444601",
    latitude: 20.9308,
    longitude: 77.7562
  },
  {
    id: "rec-2",
    name: "Local Culinary Tour",
    category: "Authentic Food",
    rating: "4.5 (3k+ Reviews)",
    image: "/local_culinary.png",
    description: "Discover the best culinary offerings of Amravati, featuring traditional spicy Varhadi Saoji mutton/chicken curries, vegetarian shev bhaji, hot bhakris, and local sweet pedas.",
    address: "Various Locations, Amravati",
    latitude: 20.9374,
    longitude: 77.7796
  },
  {
    id: "rec-3",
    name: "Chhatri Talao",
    category: "Nature Walk",
    rating: "4.2 (850+ Reviews)",
    image: "/chhatri_talao.png",
    description: "A tranquil lake built in 1888 for Amravati's drinking water, now transformed into a scenic recreational park with walking trails, small boating docks, and serene sunset views.",
    address: "Dastur Nagar Road, Amravati, Maharashtra 444606",
    latitude: 20.9102,
    longitude: 77.7812
  }
];