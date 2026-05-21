import React from "react";

// List of Indian States for dropdown
export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry"
];

// Occupation Categories matching scheme databases
export const occupationCategories = [
  { value: "Student", label: "Student", schemeCategory: "Students" },
  { value: "Farmer", label: "Farmer", schemeCategory: "Farmers" },
  { value: "Woman Entrepreneur", label: "Woman Entrepreneur", schemeCategory: "Women" },
  { value: "Senior Citizen", label: "Senior Citizen", schemeCategory: "Senior Citizens" },
  { value: "Unemployed", label: "Unemployed Youth", schemeCategory: "Unemployed" },
  { value: "Startup Founder", label: "Startup Founder", schemeCategory: "Startups" },
  { value: "Person with Disability", label: "Person with Disability (Divyangjan)", schemeCategory: "Disability" }
];

// Categories list
export const categories = ["All", "Students", "Farmers", "Women", "Senior Citizens", "Unemployed", "Startups", "Disability"];

// Comprehensive, realistic government schemes
export const initialSchemes = [
  {
    id: 1,
    title: "Post-Matric Scholarship Scheme",
    category: "Students",
    ministry: "Ministry of Social Justice & Empowerment",
    benefit: "100% Tuition Fee & Maintenance Allowance",
    description: "Financial assistance for meritorious students belonging to minority, backward, or low-income families to pursue post-matric or post-secondary courses.",
    eligibility: "Students in registered colleges with annual family income less than ₹2.5 Lakhs.",
    documents: ["Income Certificate", "Caste Certificate", "Aadhaar Card", "Last Marksheet"],
    icon: (
      <svg className="w-8 h-8 text-orange-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm0 0V20.05" />
      </svg>
    ),
    badgeColor: "bg-blue-50 text-blue-700 border-blue-100",
  },
  {
    id: 2,
    title: "PM-KISAN Samman Nidhi",
    category: "Farmers",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    benefit: "₹6,000 Direct Cash Benefit Annually",
    description: "An initiative by the government providing land-holding farmer families income support in three equal quarterly installments of ₹2,000.",
    eligibility: "Small and marginal landholder farmer families with cultivable land holdings.",
    documents: ["Land Revenue Documents", "Aadhaar Card", "Bank Account Passbook"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  {
    id: 3,
    title: "Mahila Co-operative Startup Fund",
    category: "Women",
    ministry: "Ministry of Women & Child Development",
    benefit: "Low-interest loans up to ₹25 Lakhs & 50% subsidy",
    description: "Financial assistance and credit lines to support women entrepreneurs to set up co-operative stores, cloud kitchens, retail businesses, and small industries.",
    eligibility: "Women aged 18-55, running or starting a venture with minimum 51% female ownership.",
    documents: ["Business Plan Proof", "Identity Proof", "Address Proof", "Bank Statements"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    badgeColor: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100",
  },
  {
    id: 4,
    title: "Pradhan Mantri Vaya Vandana Yojana (PMVVY)",
    category: "Senior Citizens",
    ministry: "Ministry of Finance / LIC",
    benefit: "Guaranteed 7.4% Return & Guaranteed Pension",
    description: "A secure retirement pension scheme designed to provide social security and protect elderly citizens against a future fall in interest yields.",
    eligibility: "Indian Citizens aged 60 years or above.",
    documents: ["Age Proof Certificate", "Aadhaar Card", "Bank Account Details", "PAN Card"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badgeColor: "bg-amber-50 text-amber-700 border-amber-100",
  },
  {
    id: 5,
    title: "PM Swavalamban Skill Certification",
    category: "Unemployed",
    ministry: "Ministry of Skill Development & Entrepreneurship",
    benefit: "100% Free Training & ₹1,500/month Allowance",
    description: "Empowers youth to take up industry-relevant vocational training in artificial intelligence, robotics, digital marketing, and advanced technologies.",
    eligibility: "Unemployed youth or school/college dropouts aged 15-45.",
    documents: ["Aadhaar Card", "Education Marksheet", "Unemployed Declaration"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    badgeColor: "bg-rose-50 text-rose-700 border-rose-100",
  },
  {
    id: 6,
    title: "Stand-Up India Loan Scheme",
    category: "Startups",
    ministry: "Ministry of Finance",
    benefit: "₹10 Lakh to ₹1 Crore Business Loan Assistance",
    description: "A financial scheme fostering entrepreneurship among greenfield startups, providing easy bank credits to set up manufacturing, services, or trading enterprises.",
    eligibility: "Greenfield startups, with at least one SC/ST or woman entrepreneur holding 51%+ share.",
    documents: ["Detailed Project Report (DPR)", "Caste Certificate", "Company Pan Card", "Aadhaar Card"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-100",
  },
  {
    id: 7,
    title: "ADIP Scheme Assistance",
    category: "Disability",
    ministry: "Ministry of Social Justice & Empowerment",
    benefit: "Free Modern Aids, Wheelchairs & Assistive Tech",
    description: "Assists needy persons with disabilities in procuring durable, sophisticated, and standard aids and appliances that can promote their rehabilitation.",
    eligibility: "Indian citizens with 40% or more certified disability and monthly income under ₹30,000.",
    documents: ["Disability Certificate (UDID)", "Income Certificate", "Aadhaar Card", "Address Proof"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    ),
    badgeColor: "bg-sky-50 text-sky-700 border-sky-100",
  }
];
