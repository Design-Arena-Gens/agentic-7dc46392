export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  totalReviews: number;
  yearsExperience: number;
  languages: string[];
  acceptingNewPatients: boolean;
  telehealth: boolean;
  insurances: string[];
  location: {
    clinic: string;
    address: string;
    city: string;
    state: string;
    lat: number;
    lng: number;
  };
  nextAvailable: string;
  bio: string;
};

export const doctors: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Maya Chen",
    specialty: "Cardiology",
    rating: 4.9,
    totalReviews: 287,
    yearsExperience: 14,
    languages: ["English", "Mandarin"],
    acceptingNewPatients: true,
    telehealth: true,
    insurances: ["BlueCross", "UnitedHealthcare", "Aetna"],
    location: {
      clinic: "Pulse Heart Institute",
      address: "1450 Sunset Blvd",
      city: "Los Angeles",
      state: "CA",
      lat: 34.052235,
      lng: -118.243683
    },
    nextAvailable: "Today · 4:30 PM",
    bio: "Board-certified cardiologist focused on prevention-first care, remote monitoring, and lifestyle-tailored treatment plans."
  },
  {
    id: "d2",
    name: "Dr. Alejandro Rivera",
    specialty: "Family Medicine",
    rating: 4.8,
    totalReviews: 192,
    yearsExperience: 11,
    languages: ["English", "Spanish"],
    acceptingNewPatients: true,
    telehealth: true,
    insurances: ["BlueShield", "Oscar", "Medi-Cal"],
    location: {
      clinic: "CareCircle Medical",
      address: "2120 Market Street",
      city: "San Francisco",
      state: "CA",
      lat: 37.774929,
      lng: -122.419418
    },
    nextAvailable: "Tomorrow · 9:00 AM",
    bio: "Continuity-focused family physician delivering hybrid in-person and telehealth visits for busy families and professionals."
  },
  {
    id: "d3",
    name: "Dr. Priya Malhotra",
    specialty: "Pediatrics",
    rating: 5,
    totalReviews: 341,
    yearsExperience: 9,
    languages: ["English", "Hindi"],
    acceptingNewPatients: false,
    telehealth: true,
    insurances: ["Kaiser Permanente", "Cigna", "BlueCross"],
    location: {
      clinic: "BrightStart Pediatrics",
      address: "7800 N Sheridan Rd",
      city: "Chicago",
      state: "IL",
      lat: 41.878113,
      lng: -87.629799
    },
    nextAvailable: "Mon · 11:15 AM",
    bio: "Award-winning pediatrician specializing in integrative wellness, neurodiversity, and parent coaching."
  },
  {
    id: "d4",
    name: "Dr. Lucas Meyer",
    specialty: "Dermatology",
    rating: 4.7,
    totalReviews: 154,
    yearsExperience: 8,
    languages: ["English", "German"],
    acceptingNewPatients: true,
    telehealth: false,
    insurances: ["Aetna", "Cigna", "UnitedHealthcare"],
    location: {
      clinic: "Glow Dermatology Group",
      address: "99 Hudson St",
      city: "New York",
      state: "NY",
      lat: 40.712776,
      lng: -74.005974
    },
    nextAvailable: "Fri · 2:45 PM",
    bio: "Evidence-led dermatologist with focus on minimally invasive procedures, acne relief, and personalized skincare programs."
  },
  {
    id: "d5",
    name: "Dr. Amina Yusuf",
    specialty: "Psychiatry",
    rating: 4.95,
    totalReviews: 221,
    yearsExperience: 12,
    languages: ["English", "Arabic"],
    acceptingNewPatients: true,
    telehealth: true,
    insurances: ["Humana", "BlueCross", "UnitedHealthcare"],
    location: {
      clinic: "MindSpring Wellness",
      address: "500 Peachtree St NE",
      city: "Atlanta",
      state: "GA",
      lat: 33.749001,
      lng: -84.387978
    },
    nextAvailable: "Today · 6:50 PM",
    bio: "Holistic psychiatrist offering medication management, culturally aware therapy, and digital support between sessions."
  },
  {
    id: "d6",
    name: "Dr. Noah Patel",
    specialty: "Orthopedics",
    rating: 4.6,
    totalReviews: 177,
    yearsExperience: 16,
    languages: ["English", "Gujarati"],
    acceptingNewPatients: true,
    telehealth: false,
    insurances: ["BlueCross", "Tricare", "Medicare"],
    location: {
      clinic: "Stride Orthopedic Center",
      address: "1422 Broadway",
      city: "Seattle",
      state: "WA",
      lat: 47.606209,
      lng: -122.332069
    },
    nextAvailable: "Thu · 10:20 AM",
    bio: "Orthopedic surgeon specializing in sports medicine, providing data-backed rehab plans and motion tracking."
  },
  {
    id: "d7",
    name: "Dr. Sofia Martins",
    specialty: "Obstetrics & Gynecology",
    rating: 4.93,
    totalReviews: 263,
    yearsExperience: 10,
    languages: ["English", "Portuguese"],
    acceptingNewPatients: true,
    telehealth: true,
    insurances: ["BlueShield", "UnitedHealthcare", "Medicaid"],
    location: {
      clinic: "Harbor Women's Health",
      address: "600 Congress Ave",
      city: "Austin",
      state: "TX",
      lat: 30.267153,
      lng: -97.743057
    },
    nextAvailable: "Sat · 8:40 AM",
    bio: "OB/GYN blending evidence-based prenatal care with digital tracking and postnatal recovery pathways."
  },
  {
    id: "d8",
    name: "Dr. Elias Novak",
    specialty: "Neurology",
    rating: 4.85,
    totalReviews: 198,
    yearsExperience: 13,
    languages: ["English", "Polish"],
    acceptingNewPatients: false,
    telehealth: true,
    insurances: ["Aetna", "BlueCross", "Cigna"],
    location: {
      clinic: "NeuroSynapse Clinic",
      address: "330 Main St",
      city: "Boston",
      state: "MA",
      lat: 42.360081,
      lng: -71.058884
    },
    nextAvailable: "Wed · 3:05 PM",
    bio: "Neurologist leveraging precision imaging, AI EEG interpretation, and collaborative chronic care plans."
  },
  {
    id: "d9",
    name: "Dr. Lila Thompson",
    specialty: "Endocrinology",
    rating: 4.88,
    totalReviews: 176,
    yearsExperience: 9,
    languages: ["English", "French"],
    acceptingNewPatients: true,
    telehealth: true,
    insurances: ["BlueCross", "Aetna", "Oscar"],
    location: {
      clinic: "Balance Endocrine Center",
      address: "400 King St W",
      city: "Toronto",
      state: "ON",
      lat: 43.653225,
      lng: -79.383186
    },
    nextAvailable: "Tue · 1:00 PM",
    bio: "Endocrinologist focusing on metabolic health, wearable integration, and collaborative nutrition planning."
  },
  {
    id: "d10",
    name: "Dr. Marcus Allen",
    specialty: "Internal Medicine",
    rating: 4.75,
    totalReviews: 143,
    yearsExperience: 18,
    languages: ["English"],
    acceptingNewPatients: false,
    telehealth: false,
    insurances: ["Medicare", "Humana", "BlueCross"],
    location: {
      clinic: "Lakeview Health Partners",
      address: "250 State St",
      city: "Salt Lake City",
      state: "UT",
      lat: 40.76078,
      lng: -111.891045
    },
    nextAvailable: "Fri · 9:15 AM",
    bio: "Primary care physician coordinating long-term wellness, chronic disease management, and lifestyle optimization."
  }
];
