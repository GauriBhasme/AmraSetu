import React from "react";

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
    longitude: 77.7554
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
    longitude: 77.7610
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
    longitude: 77.7592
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
    image: "/local_culinary.png"
  },
  {
    id: "food-2",
    name: "Amravati Saoji Bhojnalaya",
    description: "A famous local culinary spot renowned for serving the authentic, ultra-spicy Nagpur/Varhadi Saoji style non-veg and veg curries, traditionally slow-cooked with proprietary hand-ground spices, served with hot bhakris.",
    contact: "+91 98450 12345",
    address: "Rajapeth Square, Badnera Road, Amravati, Maharashtra 444601",
    type: "Casual Dining / Saoji Spices",
    workingHours: "12:00 PM - 04:00 PM, 07:00 PM - 11:00 PM",
    rating: "4.3 (780+ Reviews)"
  },
  {
    id: "food-3",
    name: "Durga Vihar & Sweets",
    description: "A popular, historic vegetarian eatery in the heart of the old city, serving freshly fried samosas, spicy kachoris, custom pav bhaji, local street food snacks, and classic Indian sweets.",
    contact: "0721-2574052",
    address: "Shyam Chowk, Amravati, Maharashtra 444601",
    type: "Vegetarian / Street Food",
    workingHours: "08:00 AM - 10:00 PM",
    rating: "4.0 (1.2k+ Reviews)"
  }
];

// Local Amravati Events Data
export const amravatiEvents = [
  {
    id: "event-1",
    name: "Amravati Cultural Fest 2024",
    description: "A grand state-supported annual cultural festival celebrating local art forms, classical music, traditional dance dramas, regional craft bazaars, and extensive food courts showcasing Varhadi and Saoji delicacies.",
    date: "May 25 - May 28, 2026",
    workingHours: "04:00 PM - 10:00 PM",
    address: "Science Score Ground, Camp Road, Amravati, Maharashtra 444602",
    type: "Cultural Carnival / Festival",
    contact: "0721-2662235 (District Cultural Cell)",
    rating: "4.8 (Featured Today)",
    image: "/cultural_fest_banner.png"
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
    rating: "4.9 (Grand Celebration)"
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
    rating: "4.7 (Monsoon Special)"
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
    website: "https://amravati.gov.in"
  },
  {
    id: "office-2",
    name: "Amravati Municipal Corporation (AMC) Headquarters",
    department: "Urban Development & Civil Services",
    description: "The governing civic body responsible for municipal services, urban planning, sanitation, road maintenance, public water supply, property tax collections, and local trade licenses in Amravati City.",
    contact: "0721-2573228 / amc.amravati@mpcb.gov.in",
    address: "Rajapeth Road, Near Railway Overbridge, Amravati, Maharashtra 444601",
    workingHours: "10:00 AM - 06:00 PM (Closed on Sundays & Saturdays)",
    website: "https://amravatimunicipalcorporation.co.in"
  },
  {
    id: "office-3",
    name: "Police Commissioner Office, Amravati",
    department: "Home Affairs / Law & Order",
    description: "Headquarters of the Amravati City Police, overseeing law enforcement, traffic regulation, citizen safety protocols, passport verification, crime prevention, and emergency response operations.",
    contact: "0721-2551000 / cp.amravati@mahapolice.gov.in",
    address: "Camp Area, Near Irwin Hospital Square, Amravati, Maharashtra 444602",
    workingHours: "24 Hours (Citizen Service Desk 10:00 AM - 06:00 PM)",
    website: "https://amravaticitypolice.gov.in"
  },
  {
    id: "office-4",
    name: "Tahsil Office, Amravati",
    department: "Land Records & Revenue Administration",
    description: "Sub-district revenue office managing local land records, crop surveys, caste certificate issues, income verification certificates, domicile registers, and local election administration.",
    contact: "0721-2662059",
    address: "Morshi Road, Near Irwin Chowk, Amravati, Maharashtra 444601",
    workingHours: "09:45 AM - 06:15 PM (Closed on Sundays & 2nd/4th Saturdays)"
  },
  {
    id: "office-5",
    name: "Zilla Parishad Amravati HQ",
    department: "Rural Development & Panchayati Raj",
    description: "The rural local government body administering secondary education, rural healthcare centers (PHC), drinking water schemes, rural road networks, and agricultural extension services across Amravati district villages.",
    contact: "0721-2662241 / zp.amravati@maharashtra.gov.in",
    address: "Camp Road, Opposite Collectorate Office, Amravati, Maharashtra 444602",
    workingHours: "10:00 AM - 05:30 PM (Closed on Sundays)"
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
    address: "Gandhi Chowk, Amravati, Maharashtra 444601"
  },
  {
    id: "rec-2",
    name: "Local Culinary Tour",
    category: "Authentic Food",
    rating: "4.5 (3k+ Reviews)",
    image: "/local_culinary.png",
    description: "Discover the best culinary offerings of Amravati, featuring traditional spicy Varhadi Saoji mutton/chicken curries, vegetarian shev bhaji, hot bhakris, and local sweet pedas.",
    address: "Various Locations, Amravati"
  },
  {
    id: "rec-3",
    name: "Chhatri Talao",
    category: "Nature Walk",
    rating: "4.2 (850+ Reviews)",
    image: "/chhatri_talao.png",
    description: "A tranquil lake built in 1888 for Amravati's drinking water, now transformed into a scenic recreational park with walking trails, small boating docks, and serene sunset views.",
    address: "Dastur Nagar Road, Amravati, Maharashtra 444606"
  }
];
