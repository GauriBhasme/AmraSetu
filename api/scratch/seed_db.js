import { supabaseAdmin } from "../config/supabase.js";

async function seed() {
  console.log("Seeding database...");

  // 1. Clear empty or existing test entries in businesses and events if needed
  // (We'll just insert if they are empty)
  
  // Let's seed businesses
  const { data: existingBiz } = await supabaseAdmin.from("businesses").select("id").limit(1);
  if (!existingBiz || existingBiz.length === 0) {
    console.log("Seeding businesses...");
    const { data: insertedBiz, error: bizErr } = await supabaseAdmin.from("businesses").insert([
      {
        name: "Amravati Heritage Textiles Co.",
        category: "Heritage Preservation",
        description: "Promoting and preserving traditional handloom weaving and local Maharashtrian textile art since 1994.",
        email: "contact@amravatiheritage.org",
        contact: "+91 98765 43210",
        address: "102, Shrikrishna Peth, Near Rajapeth, Amravati",
        pincode: "444601",
        gstin: "27AAAAA1111A1Z1",
        pan: "AAAAA1111A",
        timings: "Mon-Sat: 10:00 AM - 08:00 PM | Sun: Closed",
        website: "https://amravatiheritagetextiles.amravati.org",
        trust_score: 99,
        is_verified: true
      },
      {
        name: "Durga Pure Veg Restaurant",
        category: "Catering and Food Services",
        description: "Famous for authentic Varhadi cuisine, thalis, and local Maharashtrian breakfast delicacies.",
        email: "durgaveg@amravati.org",
        contact: "+91 98223 34455",
        address: "Opposite Irwin Hospital Main Gate, Irwin Square, Amravati",
        pincode: "444601",
        gstin: "27BBBBB2222B2Z2",
        pan: "BBBBB2222B",
        timings: "Mon-Sun: 08:00 AM - 11:00 PM",
        website: "https://durgaveg.amravati.org",
        trust_score: 95,
        is_verified: true
      }
    ]).select();

    if (bizErr) {
      console.error("Error seeding businesses:", bizErr.message);
    } else {
      console.log("Seeded businesses:", insertedBiz.length);
      
      // Let's seed events using these businesses
      console.log("Seeding events...");
      const heritageBizId = insertedBiz[0].id;
      const foodBizId = insertedBiz[1].id;
      
      const { error: evErr } = await supabaseAdmin.from("events").insert([
        {
          business_id: heritageBizId,
          name: "Annual Handloom and Craft Bazaar",
          type: "Exhibition",
          description: "Explore exquisite hand-woven sarees, local cotton fabrics, and live weaving demonstrations by master craftsmen.",
          date: "May 25 - May 28, 2026",
          timings: "11:00 AM - 09:00 PM",
          address: "Sanskruti Bhavan Hall, Irwin Square, Amravati",
          contact: "+91 98765 43210",
          image_url: "/local_culinary.png",
          approval_status: "approved",
          rating: "4.8 (120 reviews)"
        },
        {
          business_id: foodBizId,
          name: "Varhadi Food Festival & Cooking Workshop",
          type: "Food Festival",
          description: "Taste authentic Varhadi recipes and learn the secrets of spicy Saoji spice blends from culinary veterans.",
          date: "June 2, 2026",
          timings: "06:00 PM - 10:00 PM",
          address: "Durga Veg Banquet Hall, Irwin Square, Amravati",
          contact: "+91 98223 34455",
          image_url: "/cultural_fest_banner.png",
          approval_status: "approved",
          rating: "4.9 (85 reviews)"
        }
      ]);
      if (evErr) {
        console.error("Error seeding events:", evErr.message);
      } else {
        console.log("Seeded events successfully!");
      }
    }
  }

  // Let's seed more schemes
  const { data: existingSchemes } = await supabaseAdmin.from("schemes").select("id");
  if (existingSchemes && existingSchemes.length <= 1) {
    console.log("Seeding schemes...");
    const { error: schErr } = await supabaseAdmin.from("schemes").insert([
      {
        "Assigned Category": "Agriculture & Farmers",
        "Scheme Name": "Mahatma Jyotirao Phule Shetkari Karjmukti Yojna",
        "Scheme Type": "Subsidy & Loan Waiver",
        "Eligibility Criteria": "Small and marginal farmers of Maharashtra with crop loans up to 2 Lakhs.",
        "Required Documents": "Aadhaar Card, Land Holding Documents (7/12 extract), Bank Passbook, Loan Account Details.",
        "Benefits of Scheme": "Direct waiver of crop loan up to ₹2,00,000 transferred to farmer accounts.",
        "Application Process": "Visit your nearest CSC (Aaple Sarkar Seva Kendra) with Aadhaar card for biometric authentication.",
        "Official Website Link": "https://mjpsky.maharashtra.gov.in",
        "Processing Time": "15 to 30 Working Days",
        "Related offices": "District Agriculture Officer, Collector Office Road, Amravati"
      },
      {
        "Assigned Category": "Business & Entrepreneurship",
        "Scheme Name": "Pramod Mahajan Kaushalya Vikas Yojna",
        "Scheme Type": "Skill Development & Employment",
        "Eligibility Criteria": "Unemployed youth aged 18 to 45 residing in Maharashtra.",
        "Required Documents": "Aadhaar Card, Educational Certificates, Address Proof, Passport Size Photo.",
        "Benefits of Scheme": "Free skill training, certification, and assistance for job placement or self-employment startup kits.",
        "Application Process": "Register online via Aaple Sarkar MahaSwayam portal or visit designated training centers.",
        "Official Website Link": "https://mahaswayam.gov.in",
        "Processing Time": "Instant training slot confirmation",
        "Related offices": "District Skill Development, Employment & Entrepreneurship Guidance Center, Irwin Square, Amravati"
      }
    ]);
    if (schErr) {
      console.error("Error seeding schemes:", schErr.message);
    } else {
      console.log("Seeded schemes successfully!");
    }
  }

  // Let's seed more offices
  const { data: existingOffices } = await supabaseAdmin.from("offices").select("id");
  if (existingOffices && existingOffices.length <= 1) {
    console.log("Seeding offices...");
    const { error: offErr } = await supabaseAdmin.from("offices").insert([
      {
        "Assigned Category": "Municipal Corporation",
        "Office Name": "Amravati Municipal Corporation (AMC)",
        "Office Type": "Local Government Head Office",
        "Department Name": "Urban Development Department",
        "Address": "Rajapeth, Badnera Road, Amravati, Maharashtra 444601",
        "Contact Number": "0721-2564233 / amc@maharashtra.gov.in",
        "Working Hours": "Mon-Sat: 09:45 AM - 06:15 PM | 2nd & 4th Saturdays Closed",
        "Services Provided": "Birth/Death Certificates, Property Tax Payment, Water Connection Approvals, Building Permission certificates.",
        "Google Maps Link": "https://goo.gl/maps/amravati-municipal-corp"
      },
      {
        "Assigned Category": "District Administration",
        "Office Name": "Collectorate Office, Amravati",
        "Office Type": "District Headquarters",
        "Department Name": "Revenue & General Administration",
        "Address": "Collector Office Road, Camp Area, Amravati, Maharashtra 444602",
        "Contact Number": "0721-2662002 / collector.amravati@maharashtra.gov.in",
        "Working Hours": "Mon-Sat: 09:45 AM - 06:15 PM | Sundays Closed",
        "Services Provided": "Caste Certificates, Income Certificates, Land Record Verification (7/12), Grievance Redressal.",
        "Google Maps Link": "https://goo.gl/maps/collector-office-amravati"
      }
    ]);
    if (offErr) {
      console.error("Error seeding offices:", offErr.message);
    } else {
      console.log("Seeded offices successfully!");
    }
  }

  console.log("Seeding process finished!");
}

seed();
