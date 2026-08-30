// -------------------------------------------------------------
// CENTRAL EDITABLE DATA CONFIG FOR DEMO HOSPITAL
// All texts, doctors, hospitals, specialities, packages, blogs, 
// announcements, patient stories, and contact info are editable here.
// -------------------------------------------------------------

export interface HospitalLocation {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: 'Delhi NCR' | 'Maharashtra' | 'Punjab' | 'Uttar Pradesh' | 'Uttarakhand' | 'Odisha';
  address: string;
  phone: string;
  emergencyPhone: string;
  beds: string;
  rating: number;
  reviewsCount: number;
  image: string;
  specialities: string[];
  keyHighlights: string[];
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  speciality: string;
  specialityId: string;
  qualifications: string;
  designation: string;
  experienceYears: number;
  hospitalName: string;
  hospitalLocationId: string;
  state: 'Delhi NCR' | 'Maharashtra' | 'Punjab' | 'Uttar Pradesh' | 'Uttarakhand' | 'Odisha';
  image: string;
  opdSchedule: string;
  about: string;
  procedures: string[];
  languages: string[];
  education?: string[];
  fellowships?: string[];
  awards?: string[];
  memberships?: string[];
}

export interface SpecialityItem {
  id: string;
  slug: string;
  title: string;
  category: 'Speciality' | 'Procedure';
  shortDesc: string;
  fullDesc: string;
  image: string;
  iconName: string;
  keyProcedures: string[];
  features: string[];
}

export interface QuickService {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  link: string;
  iconName: string;
  image: string;
  badge?: string;
}

export interface PatientStory {
  id: string;
  title: string;
  patientName: string;
  age: number;
  treatment: string;
  doctorName: string;
  hospitalName: string;
  thumbnail: string;
  videoUrl: string; // YouTube embed or video placeholder
  summary: string;
  fullQuote: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  authorName: string;
  authorDesignation: string;
  publishedDate: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface Announcement {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  link: string;
}

export interface ClinicalStory {
  id: string;
  slug: string;
  title: string;
  speciality: string;
  summary: string;
  details: string;
  image: string;
  outcome: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  awardedBy: string;
  description: string;
  iconName: string;
}

// -------------------------------------------------------------
// CORE BRAND CONFIGURATION — RAJENDRA HOSPITAL
// -------------------------------------------------------------
export const SITE_CONFIG = {
  name: "Rajendra Hospital",
  tagline: "Center of Advanced URO & Gyane Laparoscopy & Stone Management",
  subTagline: "100-Beded Multi-Speciality Hospital in Gorakhpur, UP (NABH Certified)",
  phone: "+91 77030 82561",
  whatsappNumber: "+91 77030 82561",
  whatsappUrl: "https://wa.me/917703082561?text=Hello%20Rajendra%20Hospital,%20I%20would%20like%20to%20inquire%20about%20your%20medical%20services.",
  emergencyPhone: "+91 77030 82561",
  email: "info@rajendrahospital.co.in",
  address: "Deoria Road, Near M.M.M. Engineering College (MMMUT), Gorakhpur, Uttar Pradesh – 273010",
  logo: "/images/Logo-Primary.png",
  logoIcon: "/images/logo.png",
  primaryColor: "#003B70", // Medical Navy
  secondaryColor: "#10B981", // Emerald / Teal
  accentColor: "#F36B21", // Warm Orange
  stats: {
    hospitalsCount: "1 Premier Campus",
    bedsCount: "100+ Beds",
    doctorsCount: "25+ Specialists",
    patientsTreated: "150,000+",
    surgeriesDone: "35,000+",
    specialitiesCount: "10+ Departments"
  }
};

// -------------------------------------------------------------
// HERO SLIDER (3 Authentic Slides)
// -------------------------------------------------------------
export const HERO_SLIDES = [
  {
    id: 1,
    badge: "NABH Certified & Ayushman Bharat Empanelled",
    heading: "Center of Advanced URO & Gyane Laparoscopy & Stone Management",
    subheading: "Purvanchal's premier 100-bedded multi-speciality hospital managed by Dr. Abhishek Yadav, bringing world-class laser surgery, dialysis, and emergency trauma care to Gorakhpur.",
    primaryCta: "Book an Appointment",
    primaryLink: "/book-an-appointment",
    secondaryCta: "Explore Departments",
    secondaryLink: "/treatments",
    bgImage: "/gallery/hospital-premise.jpg",
    highlightPill: "100+ Beds | NABH Accredited | 24/7 Emergency & ICU"
  },
  {
    id: 2,
    badge: "Advanced Urology & Laser Surgery",
    heading: "Painless Laser Kidney Stone Surgery (PCNL / RIRS / URS)",
    subheading: "Equipped with state-of-the-art Holmium Laser Lithotripsy and high-definition laparoscopy towers for rapid recovery and same-day discharge.",
    primaryCta: "Consult Dr. Abhishek Yadav",
    primaryLink: "/doctors/dr-abhishek-yadav",
    secondaryCta: "View Urology Dept",
    secondaryLink: "/treatments/urology",
    bgImage: "/gallery/urology-laser.png",
    highlightPill: "Over 15,000+ Successful Laser Stone Surgeries"
  },
  {
    id: 3,
    badge: "Women's Health & Gynaec Laparoscopy",
    heading: "Advanced Maternity, 3D Laparoscopy & High-Risk Pregnancy Care",
    subheading: "Expert maternal care, painless deliveries, 3D laparoscopic hysterectomy, and Level-3 NICU newborn care under Dr. Pramila Yadav.",
    primaryCta: "Consult Dr. Pramila Yadav",
    primaryLink: "/doctors/dr-pramila-yadav",
    secondaryCta: "View Gynaecology Dept",
    secondaryLink: "/treatments/obstetrics-gynaecology",
    bgImage: "/gallery/laparoscopy-ot.png",
    highlightPill: "24x7 Emergency Labour Room & NICU Readiness"
  }
];

// -------------------------------------------------------------
// QUICK HEALTHCARE SERVICES ROW
// -------------------------------------------------------------
export const QUICK_SERVICES: QuickService[] = [
  {
    id: "ayushman-bharat",
    title: "Ayushman Bharat PM-JAY",
    tagline: "Cashless Treatment",
    desc: "100% Cashless surgical and medical treatments for all Ayushman Golden Card holders.",
    link: "/services#ayushman",
    iconName: "ShieldCheck",
    image: "/gallery/ayushman-bharat.jpg",
    badge: "Free Treatment"
  },
  {
    id: "dialysis-unit",
    title: "24/7 Hemodialysis",
    tagline: "Dedicated Renal Care",
    desc: "Modern dialysis stations with dedicated RO water plant and round-the-clock nephrology supervision.",
    link: "/treatments/dialysis",
    iconName: "Droplets",
    image: "/departments/dialysis.png",
    badge: "24x7 Available"
  },
  {
    id: "laser-stone",
    title: "Laser Stone Surgery",
    tagline: "PCNL / RIRS / URS",
    desc: "Painless laser fragmentation of kidney and ureteric stones without large surgical cuts.",
    link: "/treatments/urology",
    iconName: "Cpu",
    image: "/gallery/urology-laser.png",
    badge: "Laser Tech"
  },
  {
    id: "emergency-icu",
    title: "24/7 Trauma & ICU",
    tagline: "Critical Life Support",
    desc: "Advanced multi-parameter ICU ventilators, emergency resuscitation, and dedicated trauma OT.",
    link: "/emergency",
    iconName: "ShieldAlert",
    image: "/departments/icu.png",
    badge: "24x7 Emergency"
  },
  {
    id: "pathology-xray",
    title: "Diagnostics & Labs",
    tagline: "Pathology & Digital X-Ray",
    desc: "Automated biochemistry laboratory and digital X-ray ultrasound for accurate same-day reports.",
    link: "/demo-lab",
    iconName: "FlaskConical",
    image: "/departments/radiology.png",
    badge: "NABL Standards"
  }
];

// -------------------------------------------------------------
// SPECIALITIES & DEPARTMENTS (10 Verified Departments)
// -------------------------------------------------------------
export const SPECIALITIES: SpecialityItem[] = [
  {
    id: "urology",
    slug: "urology",
    title: "Advanced Urology & Laser Surgery",
    category: "Speciality",
    shortDesc: "Specialised care for urinary tract conditions, kidney stones, prostate health, and laser lithotripsy.",
    fullDesc: "Our department of Advanced Urology is headed by Dr. Abhishek Yadav (MCh Urology). Equipped with Holmium Laser lithotripsy, flexible ureteroscopes (RIRS), and mini-PCNL systems for painless, stitchless kidney stone removal.",
    image: "/departments/urology.png",
    iconName: "Droplets",
    keyProcedures: ["Laser Stone Surgery (PCNL, RIRS, URS)", "Transurethral Resection of Prostate (TURP)", "Laparoscopic Pyeloplasty", "Reconstructive Urethral Surgery", "Bladder Tumor Resection (TURBT)"],
    features: ["Holmium laser stone fragmentation", "Same-day discharge for minor endoscopic procedures", "Clean room positive pressure OT", "Over 15,000+ successful stone cases"]
  },
  {
    id: "nephrology",
    slug: "nephrology",
    title: "Nephrology & Renal Sciences",
    category: "Speciality",
    shortDesc: "Comprehensive kidney care, chronic kidney disease (CKD) management, and hemodialysis.",
    fullDesc: "Under Dr. Vijay Pratap Singh (DM Nephrology), our Nephrology department manages acute renal failure, diabetic kidney diseases, hypertension nephropathy, and pre/post kidney transplant care.",
    image: "/departments/nephrology.png",
    iconName: "Activity",
    keyProcedures: ["Chronic Kidney Disease (CKD) Staging", "Ultrasound-Guided Kidney Biopsy", "Permacath & Temporary Hemodialysis Access", "Glomerulonephritis Protocol"],
    features: ["Senior DM Nephrologist OPD", "Integrated round-the-clock dialysis backup", "Continuous renal replacement therapy", "Dedicated kidney diet counselling"]
  },
  {
    id: "obstetrics-gynaecology",
    slug: "obstetrics-gynaecology",
    title: "Obstetrics & Gynaecology",
    category: "Speciality",
    shortDesc: "High-risk pregnancy management, painless deliveries, and 3D laparoscopic gynaecological surgery.",
    fullDesc: "Led by Dr. Pramila Yadav (MS Obs & Gynae), providing compassionate maternity care, painless normal deliveries, high-risk obstetrics, and laparoscopic hysterectomy for uterine fibroids and ovarian cysts.",
    image: "/departments/obstetrics-gynaecology.png",
    iconName: "HeartPulse",
    keyProcedures: ["High-Risk Pregnancy Management", "3D Laparoscopic Hysterectomy (TLH)", "Painless Epidural Normal Delivery", "Infertility Workup & IUI", "Cervical Cancer Screening (Pap Smear & Colposcopy)"],
    features: ["Level-3 Neonatal Intensive Care Unit (NICU)", "Private Labour & Delivery Suites", "3D Laparoscopic Camera System", "24/7 Gynaec Emergency Readiness"]
  },
  {
    id: "dialysis",
    slug: "dialysis",
    title: "Hemodialysis Unit",
    category: "Speciality",
    shortDesc: "24x7 state-of-the-art hemodialysis facility with dedicated double-stage RO water plant.",
    fullDesc: "Our dialysis center operates 24/7 providing life-saving hemodialysis for chronic renal failure and acute uremic emergencies in a sterile, infection-controlled environment.",
    image: "/departments/dialysis.png",
    iconName: "Droplets",
    keyProcedures: ["High-Flux Hemodialysis", "Slow Low-Efficiency Daily Dialysis (SLED)", "Emergency Bedside ICU Dialysis", "AV Fistula Monitoring"],
    features: ["Double stage RO purified water plant", "Hepatitis B & C dedicated separate machines", "Zero-infection dialysis protocols", "Trained dialysis technologists & nurses"]
  },
  {
    id: "general-surgery",
    slug: "general-surgery",
    title: "General & Laparoscopic Surgery",
    category: "Speciality",
    shortDesc: "Keyhole laparoscopic surgery for gallbladder stones, hernias, appendix, and gastrointestinal diseases.",
    fullDesc: "Dr. D. P. Singh leads our minimal access surgical wing, performing advanced laparoscopic cholecystectomies, hernia mesh repairs, and proctological laser treatments.",
    image: "/departments/general-surgery.png",
    iconName: "Activity",
    keyProcedures: ["Laparoscopic Cholecystectomy (Gallbladder)", "Laparoscopic Hernia Repair (TEP/TAPP)", "Laser Piles, Fissure & Fistula Treatment", "Laparoscopic Appendectomy", "Trauma Abdominal Surgery"],
    features: ["4K Ultra-HD laparoscopic imaging", "Minimal incision & faster recovery", "Day-care surgery protocols", "Modern modular operation theatre"]
  },
  {
    id: "medicine",
    slug: "medicine",
    title: "General Medicine & Diabetology",
    category: "Speciality",
    shortDesc: "Internal medicine, diabetes, hypertension, infectious fevers, and multi-system medical conditions.",
    fullDesc: "Dr. Mahtab Alam Ansari provides comprehensive medical diagnostics and therapy for acute fevers, respiratory infections, uncontrolled diabetes, cardiovascular disorders, and geriatric health.",
    image: "/departments/medicine.png",
    iconName: "Stethoscope",
    keyProcedures: ["Comprehensive Diabetes Care", "Hypertension & Lipid Optimization", "Acute Fever & Dengue / Malaria Protocols", "Geriatric Multi-Disciplinary Management"],
    features: ["Senior physician daily OPDs", "24/7 ICU admission backup", "Rapid bedside diagnostic testing", "Preventive whole-body screening"]
  },
  {
    id: "pediatrics-nicu",
    slug: "pediatrics-nicu",
    title: "Pediatrics & Neonatal ICU (NICU)",
    category: "Speciality",
    shortDesc: "Specialised paediatric care and advanced Neonatal Intensive Care Unit for newborns and infants.",
    fullDesc: "Equipped with radiant warmers, neonatal phototherapy units, and specialized ventilators to manage preterm infants, neonatal jaundice, and childhood illnesses.",
    image: "/departments/pediatrics-nicu.png",
    iconName: "Heart",
    keyProcedures: ["Neonatal Intensive Care (NICU)", "Preterm Low Birth Weight Care", "Childhood Immunization & Vaccination", "Paediatric Emergency Care"],
    features: ["Level-3 NICU with continuous monitoring", "Dedicated neonatal resuscitation team", "Child-friendly paediatric ward", "24/7 On-duty paediatric care"]
  },
  {
    id: "radiology",
    slug: "radiology",
    title: "Radiology & Diagnostic Imaging",
    category: "Speciality",
    shortDesc: "High-resolution digital X-ray, ultrasound, color Doppler, and bedside imaging.",
    fullDesc: "Our radiology wing delivers accurate diagnostic imaging supporting urology, gynaecology, surgery, and emergency trauma assessment.",
    image: "/departments/radiology.png",
    iconName: "Cpu",
    keyProcedures: ["High-Frequency Digital X-Ray", "Obstetric 3D/4D Ultrasound", "Abdominal & Renal Color Doppler", "Ultrasound-Guided Drainage Procedures"],
    features: ["Instant digital reporting", "Low-radiation digital radiography", "Bedside mobile X-ray for ICU patients", "Expert sonologists"]
  },
  {
    id: "pathology",
    slug: "pathology",
    title: "Pathology & Diagnostic Laboratory",
    category: "Speciality",
    shortDesc: "Automated biochemistry, haematology, clinical pathology, and microbiology diagnostics.",
    fullDesc: "Operates 24x7 to ensure critical diagnostic reports for ICU patients, pre-operative clearances, and routine health checkups with stringent quality controls.",
    image: "/departments/pathology.png",
    iconName: "FlaskConical",
    keyProcedures: ["Complete Blood Counts & ESR", "Renal & Liver Function Tests", "Hormone & Thyroid Assays", "Urine & Blood Cultures"],
    features: ["Fully automated biochemistry analyzers", "Barcoded sample tracking", "Rapid emergency stat reports in 30 mins", "Internal & external QC validation"]
  },
  {
    id: "icu",
    slug: "icu",
    title: "24/7 ICU & Critical Care",
    category: "Speciality",
    shortDesc: "Round-the-clock intensive care unit with advanced ventilators, multiparameter monitors, and intensivists.",
    fullDesc: "Our Intensive Care Unit provides life-saving medical and surgical critical care for sepsis, respiratory failure, stroke, and post-operative monitoring.",
    image: "/departments/icu.png",
    iconName: "ShieldAlert",
    keyProcedures: ["Invasive Mechanical Ventilation", "Central Line & Arterial Line Placement", "Critical Hemodynamic Monitoring", "Emergency Cardiopulmonary Resuscitation (CPR)"],
    features: ["1:1 Patient to ICU nurse ratio", "Central oxygen & medical air piping", "Continuous cardiac telemetry", "24/7 Rapid response code blue team"]
  }
];

export const PROCEDURES: SpecialityItem[] = [
  {
    id: "laser-pcnl",
    slug: "pcnl-laser-stone-surgery",
    title: "PCNL (Percutaneous Nephrolithotomy)",
    category: "Procedure",
    shortDesc: "Keyhole laser surgery for large and complex kidney stones with miniature 0.5 cm puncture.",
    fullDesc: "PCNL is the gold-standard treatment for large kidney stones (> 2 cm) and staghorn calculi. Our urologists enter the kidney through a tiny keyhole incision under fluoroscopic guidance to pulverize stones using holmium laser.",
    image: "/gallery/urology-laser.png",
    iconName: "Cpu",
    keyProcedures: ["Fluoroscopic C-Arm Guidance", "Holmium Laser Stone Pulverization", "Complete Stone Clearance Check"],
    features: ["Tiny 0.5 cm keyhole incision", "Hospital discharge within 48 hours", "99%+ Stone clearance rate", "Performed by Dr. Abhishek Yadav"]
  },
  {
    id: "rirs-laser",
    slug: "rirs-flexible-ureteroscopy",
    title: "RIRS (Retrograde Intrarenal Surgery)",
    category: "Procedure",
    shortDesc: "No-cut, no-scar flexible laser surgery for kidney stones through the natural urinary tract.",
    fullDesc: "RIRS utilizes an ultra-thin flexible ureteroscope navigated through the natural urinary passage to access stones anywhere in the kidney and turn them into fine dust using holmium laser.",
    image: "/gallery/urology-laser.png",
    iconName: "Droplets",
    keyProcedures: ["Flexible Digital Ureteroscopy", "Laser Dusting Technique", "No Cut / No Scar Method"],
    features: ["Zero incision on skin", "Same-day or next-day discharge", "Ideal for bleeding-risk patients", "Rapid return to daily routine"]
  },
  {
    id: "laparoscopic-hysterectomy",
    slug: "laparoscopic-hysterectomy",
    title: "3D Laparoscopic Hysterectomy (TLH)",
    category: "Procedure",
    shortDesc: "Minimally invasive keyhole removal of uterus for fibroids and abnormal uterine bleeding.",
    fullDesc: "Performed by Dr. Pramila Yadav using 3D laparoscopic instrumentation, ensuring minimal blood loss, tiny cosmetic punctures, and rapid post-operative recovery.",
    image: "/gallery/laparoscopy-ot.png",
    iconName: "HeartPulse",
    keyProcedures: ["3D High-Definition Visualization", "Vessel Sealing Technology", "Cosmetic Keyhole Closure"],
    features: ["Walking independently within 12 hours", "Discharge in 24 to 48 hours", "Minimal post-operative pain", "Preservation of pelvic floor muscles"]
  },
  {
    id: "lap-cholecystectomy",
    slug: "laparoscopic-gallbladder-removal",
    title: "Laparoscopic Gallbladder Surgery",
    category: "Procedure",
    shortDesc: "Painless keyhole surgical removal of diseased gallbladder with stones.",
    fullDesc: "Dr. D. P. Singh performs laparoscopic cholecystectomy through 3 tiny punctures, permanently curing gallbladder stones and acute cholecystitis with rapid patient recovery.",
    image: "/departments/general-surgery.png",
    iconName: "Activity",
    keyProcedures: ["4K Laparoscopic Tower Navigation", "Harmonic Scalpel Dissection", "Day-Care Surgical Protocol"],
    features: ["Minimal hospital stay of 24 hours", "Cosmetic tiny scars", "Quick return to work in 4-5 days", "Performed under general anaesthesia"]
  }
];

// -------------------------------------------------------------
// DOCTORS DIRECTORY (5 Verified Specialists)
// -------------------------------------------------------------
export const DOCTORS: Doctor[] = [
  {
    id: "dr-abhishek-yadav",
    slug: "dr-abhishek-yadav",
    name: "Dr. Abhishek Yadav",
    speciality: "Advanced Urology & Transplant Surgery",
    specialityId: "urology",
    qualifications: "MBBS, MS, MCh (Urology) - Senior Urologist & Laparoscopic Surgeon",
    designation: "Managing Director & Senior Urologist",
    experienceYears: 15,
    hospitalName: "Rajendra Hospital, Gorakhpur",
    hospitalLocationId: "rajendra-gorakhpur",
    state: "Uttar Pradesh",
    image: "/doctors/dr-abhishek-yadav.png",
    opdSchedule: "Mon - Sat (10:00 AM - 04:00 PM)",
    about: "Dr. Abhishek Yadav is the Managing Director and Senior Urologist at Rajendra Hospital. With over 15 years of surgical excellence, he is recognized across Purvanchal for his mastery in laser kidney stone management (PCNL, RIRS, URS), prostate surgery, laparoscopic urology, and renal transplant care.",
    procedures: ["Laser Stone Lithotripsy (PCNL, RIRS, URS)", "Robotic & Laparoscopic Urology", "Transurethral Resection of Prostate (TURP)", "Reconstructive Urethral Surgery", "Kidney Transplant Care"],
    languages: ["English", "Hindi", "Bhojpuri"],
    education: ["MBBS - Premier Medical College", "MS General Surgery", "M.Ch Urology - AIIMS / SGPGI", "Fellowship in Advanced Renal Laparoscopy"],
    awards: ["Eminent Urologist of Purvanchal Award 2024", "Excellence in Laser Stone Surgery 2023"],
    memberships: ["Urological Society of India (USI)", "North Zone USI", "Indian Society of Organ Transplantation (ISOT)"]
  },
  {
    id: "dr-pramila-yadav",
    slug: "dr-pramila-yadav",
    name: "Dr. Pramila Yadav",
    speciality: "Obstetrics & Gynaecology",
    specialityId: "obstetrics-gynaecology",
    qualifications: "MBBS, MS (Obstetrics & Gynaecology) - Laparoscopy Specialist",
    designation: "Senior Consultant - Obstetrics, High-Risk Pregnancy & Gynaecological Laparoscopy",
    experienceYears: 12,
    hospitalName: "Rajendra Hospital, Gorakhpur",
    hospitalLocationId: "rajendra-gorakhpur",
    state: "Uttar Pradesh",
    image: "/doctors/dr-pramila-yadav.png",
    opdSchedule: "Mon - Sat (10:00 AM - 03:00 PM)",
    about: "Dr. Pramila Yadav is a leading Gynaecologist and Obstetrician at Rajendra Hospital with 12+ years of clinical experience. She specializes in managing high-risk pregnancies, painless deliveries, 3D laparoscopic hysterectomies, fibroid treatments, and infertility workups.",
    procedures: ["High-Risk Pregnancy Management", "3D Laparoscopic Hysterectomy (TLH)", "Painless Normal Delivery", "Infertility Workup & IUI", "Cervical Cancer Screening & Colposcopy"],
    languages: ["English", "Hindi", "Bhojpuri"],
    education: ["MBBS - Top Medical University", "MS Obstetrics & Gynaecology", "Fellowship in Minimal Access Gynaecological Surgery (FMAS)", "FICOG"],
    awards: ["Women Healthcare Excellence Leader 2024", "FOGSI Clinical Contributor 2022"],
    memberships: ["Federation of Obstetric and Gynaecological Societies of India (FOGSI)", "Gorakhpur Obs & Gynae Society"]
  },
  {
    id: "dr-vijay-pratap-singh",
    slug: "dr-vijay-pratap-singh",
    name: "Dr. Vijay Pratap Singh",
    speciality: "Nephrology & Renal Sciences",
    specialityId: "nephrology",
    qualifications: "MBBS, MD, DM (Nephrology) - Renal Specialist",
    designation: "Head - Nephrology & Dialysis Services",
    experienceYears: 10,
    hospitalName: "Rajendra Hospital, Gorakhpur",
    hospitalLocationId: "rajendra-gorakhpur",
    state: "Uttar Pradesh",
    image: "/doctors/dr-vijay-pratap-singh.png",
    opdSchedule: "Mon - Sat (10:00 AM - 04:00 PM)",
    about: "Dr. Vijay Pratap Singh is a senior nephrologist leading the nephrology and 24/7 dialysis division at Rajendra Hospital. He possesses deep clinical acumen in chronic kidney disease (CKD), acute kidney injury, hemodialysis protocols, and pre-transplant workup.",
    procedures: ["Haemodialysis & SLED Management", "Ultrasound-Guided Kidney Biopsy", "Permacath & AV Fistula Care", "Chronic Kidney Disease (CKD) Management"],
    languages: ["English", "Hindi"],
    education: ["MBBS - IMS BHU", "MD General Medicine", "DM Nephrology - SGPGIMS Lucknow"],
    awards: ["Purvanchal Renal Care Leadership 2024"],
    memberships: ["Indian Society of Nephrology (ISN)", "International Society of Nephrology"]
  },
  {
    id: "dr-d-p-singh",
    slug: "dr-d-p-singh",
    name: "Dr. D. P. Singh",
    speciality: "General & Laparoscopic Surgery",
    specialityId: "general-surgery",
    qualifications: "MBBS, MS (General Surgery) - Senior Surgeon",
    designation: "Senior Consultant - General & Minimal Access Surgery",
    experienceYears: 14,
    hospitalName: "Rajendra Hospital, Gorakhpur",
    hospitalLocationId: "rajendra-gorakhpur",
    state: "Uttar Pradesh",
    image: "/doctors/dr-dp-singh.png",
    opdSchedule: "Mon - Sat (11:00 AM - 05:00 PM)",
    about: "Dr. D. P. Singh is a senior general and laparoscopic surgeon with over 14 years of surgical expertise. He has successfully performed thousands of laparoscopic gallbladder surgeries, complex hernia repairs, appendix surgeries, and trauma interventions.",
    procedures: ["Laparoscopic Cholecystectomy (Gallbladder)", "Laparoscopic Hernia Repair (TEP/TAPP)", "Laser Proctology (Piles, Fissure, Fistula)", "Appendectomy & Emergency GI Surgeries"],
    languages: ["English", "Hindi"],
    education: ["MBBS - KGMU Lucknow", "MS General Surgery", "Fellowship in Minimal Access Surgery (FIAGES)"],
    awards: ["Surgeon of the Year Purvanchal 2023"],
    memberships: ["Association of Surgeons of India (ASI)", "IAGES"]
  },
  {
    id: "dr-mahtab-alam-ansari",
    slug: "dr-mahtab-alam-ansari",
    name: "Dr. Mahtab Alam Ansari",
    speciality: "General Medicine & Critical Care",
    specialityId: "medicine",
    qualifications: "MBBS, MD (Medicine) - Senior Consultant Physician",
    designation: "Senior Consultant - Internal Medicine & Critical Care",
    experienceYears: 10,
    hospitalName: "Rajendra Hospital, Gorakhpur",
    hospitalLocationId: "rajendra-gorakhpur",
    state: "Uttar Pradesh",
    image: "/doctors/dr-mahtab-alam-ansari.png",
    opdSchedule: "Mon - Sat (09:00 AM - 02:00 PM)",
    about: "Dr. Mahtab Alam Ansari is a senior consultant physician providing comprehensive medical care for acute fevers, respiratory infections, uncontrolled diabetes, hypertension, and 24/7 ICU patient resuscitation at Rajendra Hospital.",
    procedures: ["Comprehensive Diabetes & Hypertension Care", "Acute Fever & Infectious Disease Protocols", "24/7 ICU & Critical Care Resuscitation", "Preventive Health Assessments"],
    languages: ["English", "Hindi", "Urdu"],
    education: ["MBBS - JNMC AMU", "MD General Medicine - AMU", "IDCCM Critical Care Certification"],
    awards: ["Excellence in Intensive Medicine 2024"],
    memberships: ["Association of Physicians of India (API)", "Indian Society of Critical Care Medicine (ISCCM)"]
  }
];

// -------------------------------------------------------------
// HOSPITAL CAMPUS LOCATION
// -------------------------------------------------------------
export const HOSPITALS: HospitalLocation[] = [
  {
    id: "rajendra-gorakhpur",
    slug: "rajendra-hospital-gorakhpur",
    name: "Rajendra Hospital, Gorakhpur",
    city: "Gorakhpur",
    state: "Uttar Pradesh",
    address: "Deoria Road, Near M.M.M. Engineering College (MMMUT), Gorakhpur, Uttar Pradesh – 273010",
    phone: "+91 77030 82561",
    emergencyPhone: "+91 77030 82561",
    beds: "100+ Beds",
    rating: 4.9,
    reviewsCount: 1250,
    image: "/gallery/hospital-premise.jpg",
    specialities: ["Advanced Urology", "Obstetrics & Gynaecology", "Nephrology & Dialysis", "General & Laparoscopic Surgery", "General Medicine", "24/7 ICU & NICU"],
    keyHighlights: [
      "NABH Certified 100-bedded multi-speciality hospital",
      "Center of Advanced URO & Gyane Laparoscopy & Stone Management",
      "Managed by Dr. Abhishek Yadav (Senior Urologist)",
      "24/7 Hemodialysis unit with dedicated RO water plant",
      "Ayushman Bharat PM-JAY Empanelled for cashless care",
      "Modular Operation Theatres with Holmium Laser & 3D Laparoscopy"
    ]
  }
];

// -------------------------------------------------------------
// PATIENT STORIES / TESTIMONIALS
// -------------------------------------------------------------
export const PATIENT_STORIES: PatientStory[] = [
  {
    id: "story-1",
    title: "Relief from Severe 18mm Kidney Stone via Holmium Laser PCNL",
    patientName: "Rameshwar Prasad Pandey",
    age: 48,
    treatment: "Minimally Invasive Laser PCNL",
    doctorName: "Dr. Abhishek Yadav",
    hospitalName: "Rajendra Hospital, Gorakhpur",
    thumbnail: "/gallery/urology-laser.png",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Video player
    summary: "Rushed to Rajendra Hospital with excruciating renal colic, Dr. Abhishek Yadav performed complete laser stone pulverization through a tiny 0.5cm keyhole puncture.",
    fullQuote: "I was suffering from unbearable kidney pain for 6 months. Dr. Abhishek Yadav removed the entire stone in just 45 minutes with no big cut. I walked home on the second day!"
  },
  {
    id: "story-2",
    title: "Safe High-Risk Delivery & Preterm Baby Care at Rajendra Hospital",
    patientName: "Pooja Srivastava",
    age: 29,
    treatment: "High-Risk Pregnancy & NICU Support",
    doctorName: "Dr. Pramila Yadav",
    hospitalName: "Rajendra Hospital, Gorakhpur",
    thumbnail: "/gallery/hospital-facility-1.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "With complicated gestational hypertension, Dr. Pramila Yadav conducted a safe delivery, and the newborn received expert monitoring in our Level-3 NICU.",
    fullQuote: "Dr. Pramila Yadav and the nurses were our angels. Both me and my baby received exceptional clinical care. We are forever grateful to Rajendra Hospital."
  },
  {
    id: "story-3",
    title: "Compassionate 24/7 Hemodialysis Care under Nephrology Experts",
    patientName: "Surendra Nath Tripathi",
    age: 58,
    treatment: "Maintenance Hemodialysis & CKD Care",
    doctorName: "Dr. Vijay Pratap Singh",
    hospitalName: "Rajendra Hospital, Gorakhpur",
    thumbnail: "/departments/dialysis.png",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Managing end-stage renal disease with regular painless dialysis sessions in our clean, double-stage RO water dialysis unit.",
    fullQuote: "The dialysis unit at Rajendra Hospital is spotless. Dr. Vijay Pratap Singh regularly monitors my blood parameters and ensures I lead an active, comfortable life."
  }
];

// -------------------------------------------------------------
// HEALTH BLOGS & ARTICLES
// -------------------------------------------------------------
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "laser-kidney-stone-treatment",
    slug: "laser-kidney-stone-treatment-pcnl-rirs",
    title: "Modern Laser Treatments for Kidney Stones: Understanding PCNL and RIRS",
    category: "Advanced Urology",
    excerpt: "Gone are the days of large painful open surgeries for kidney stones. Discover how Holmium laser lithotripsy breaks stones into dust with rapid recovery.",
    content: `Kidney stones affect millions of individuals across northern India due to dietary patterns, hot weather, and water hardness. With modern urological technology, open surgery for stones is now virtually obsolete.

### 1. What is RIRS (Retrograde Intrarenal Surgery)?
RIRS is a revolutionary procedure where a flexible digital scope passes through the natural urinary passage directly into the kidney. A Holmium laser beam turns stones of up to 2 cm into fine powder without any incision on the skin.

### 2. When is PCNL (Percutaneous Nephrolithotomy) Needed?
For large staghorn stones (> 2 cm), mini-PCNL allows the urologist to create a pencil-thin 0.5 cm channel through the back directly to the kidney, ensuring 100% stone clearance under continuous C-Arm fluoroscopic guidance.

### 3. Prevention Tips:
- Drink at least 3.5 to 4 liters of water daily.
- Reduce excess table salt and oxalates in diet.
- Consult an experienced urologist at the first sign of flank pain or blood in urine.`,
    authorName: "Dr. Abhishek Yadav",
    authorDesignation: "Managing Director & Senior Urologist",
    publishedDate: "February 10, 2026",
    readTime: "4 min read",
    image: "/gallery/urology-laser.png",
    tags: ["Urology", "Kidney Stones", "Laser Surgery", "PCNL", "RIRS"]
  },
  {
    id: "high-risk-pregnancy-care",
    slug: "high-risk-pregnancy-warning-signs-and-care",
    title: "High-Risk Pregnancy: Essential Warning Signs and Preventive Maternity Care",
    category: "Obstetrics & Gynaecology",
    excerpt: "Timely antenatal screenings, blood pressure control, and expert fetal monitoring ensure healthy outcomes for both mother and child.",
    content: `Every pregnancy is unique, but conditions like gestational diabetes, pre-eclampsia (high BP), previous miscarriages, or multiple pregnancies require specialized high-risk maternal surveillance.

### Key Antenatal Milestones:
1. **First Trimester**: Early dating ultrasound and baseline blood parameters (Hb, thyroid, blood sugar).
2. **Second Trimester (18-20 Weeks)**: Level-2 anomaly scan to assess detailed fetal anatomy.
3. **Third Trimester**: Color Doppler biophysical profile and continuous fetal heart rate monitoring.

At Rajendra Hospital, our 24/7 dedicated labour room and Level-3 NICU ensure complete peace of mind for expectant mothers.`,
    authorName: "Dr. Pramila Yadav",
    authorDesignation: "Senior Consultant - Obstetrics & Gynaecology",
    publishedDate: "January 22, 2026",
    readTime: "5 min read",
    image: "/departments/obstetrics-gynaecology.png",
    tags: ["Maternity", "High-Risk Pregnancy", "Gynaecology", "NICU", "Women Health"]
  },
  {
    id: "kidney-disease-prevention",
    slug: "kidney-disease-early-warning-signs-dialysis",
    category: "Nephrology & Renal Care",
    title: "Protecting Your Kidneys: How to Prevent Chronic Kidney Disease (CKD)",
    excerpt: "Kidney damage progresses silently. Learn how regular blood pressure checks, diabetes management, and serum creatinine tests protect renal function.",
    content: `Chronic Kidney Disease (CKD) often causes no symptoms until significant functional nephrons are damaged. Early screening is essential for individuals with diabetes or hypertension.

### Warning Signs of Renal Distress:
- Swelling around the eyes or feet in the morning
- Unexplained decrease or increase in urination frequency
- Foamy or discolored urine
- Fatigue, loss of appetite, and metallic taste in mouth

Routine screening with Serum Creatinine and Urine Routine examination once a year helps catch kidney impairment at reversible stages.`,
    authorName: "Dr. Vijay Pratap Singh",
    authorDesignation: "Head - Nephrology & Dialysis",
    publishedDate: "December 18, 2025",
    readTime: "4 min read",
    image: "/departments/dialysis.png",
    tags: ["Nephrology", "Kidney Care", "Dialysis", "CKD Prevention"]
  }
];

// -------------------------------------------------------------
// HOSPITAL ANNOUNCEMENTS / UPDATES
// -------------------------------------------------------------
export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    date: "February 2026",
    tag: "NABH Accreditation",
    title: "Rajendra Hospital Re-Certified with Full NABH Quality Standards",
    summary: "Recognized for stringent patient safety protocols, sterile modular OT standards, and zero hospital infection benchmarks.",
    link: "/about"
  },
  {
    id: "ann-2",
    date: "January 2026",
    tag: "Ayushman Bharat PM-JAY",
    title: "100% Cashless Surgeries under Ayushman Bharat Golden Card Scheme",
    summary: "Comprehensive coverage for kidney stone laser surgery, laparoscopic hysterectomy, general surgery, and dialysis.",
    link: "/services"
  },
  {
    id: "ann-3",
    date: "December 2025",
    tag: "Clinical Excellence",
    title: "Over 15,000 Successful Laser Stone Lithotripsy Cases Completed",
    summary: "Leading Purvanchal in stitchless, painless laser urology with same-day patient mobilization.",
    link: "/treatments/urology"
  }
];

// -------------------------------------------------------------
// CLINICAL EXCELLENCE STORIES (Complex Cases)
// -------------------------------------------------------------
export const CLINICAL_STORIES: ClinicalStory[] = [
  {
    id: "complex-1",
    slug: "complex-staghorn-laser-pcnl",
    title: "Successful Single-Sitting Clearance of 32mm Staghorn Calculus via Mini-PCNL",
    speciality: "Advanced Urology Institute",
    summary: "A complex 32mm branching staghorn calculus pulverized with Holmium laser through a single keyhole access.",
    details: "The patient presented with recurrent urosepsis and non-functioning upper calyx. Dr. Abhishek Yadav achieved complete stone clearance under fluoroscopic control with zero blood transfusion.",
    image: "/gallery/urology-laser.png",
    outcome: "Complete stone clearance verified on post-op X-ray; discharged comfortably on day 2."
  },
  {
    id: "complex-2",
    slug: "3d-laparoscopic-myomectomy-giant-fibroid",
    title: "3D Laparoscopic Removal of Multiple Giant Uterine Fibroids (1.2 kg)",
    speciality: "Gynaecological Laparoscopy Wing",
    summary: "Uterus-preserving laparoscopic myomectomy in a 31-year-old female restoring fertility potential.",
    details: "Dr. Pramila Yadav utilized advanced bipolar vessel sealing and 3D laparoscopic optical towers to excise multiple large intramural fibroids without laparotomy.",
    image: "/gallery/laparoscopy-ot.png",
    outcome: "Normal menstrual cycle restored; patient successfully conceived 8 months later."
  }
];

// -------------------------------------------------------------
// AWARDS & ACCREDITATIONS
// -------------------------------------------------------------
export const AWARDS: AwardItem[] = [
  {
    id: "award-1",
    year: "2025",
    title: "Best Urological & Laparoscopic Hospital in Purvanchal",
    awardedBy: "Uttar Pradesh Healthcare Leadership Awards",
    description: "Awarded for exceptional clinical success in laser stone lithotripsy and 3D gynaecological keyhole surgery.",
    iconName: "Trophy"
  },
  {
    id: "award-2",
    year: "2025",
    title: "NABH Certified Hospital for Patient Safety & Clinical Excellence",
    awardedBy: "National Accreditation Board for Hospitals (NABH)",
    description: "Certified for excellence in infection control, standardized emergency care, and modern ICU governance.",
    iconName: "ShieldCheck"
  },
  {
    id: "award-3",
    year: "2024",
    title: "Excellence in Ayushman Bharat PM-JAY Implementation",
    awardedBy: "State Health Agency, Uttar Pradesh",
    description: "Honored for providing high-volume cashless surgical care to underprivileged families under PM-JAY.",
    iconName: "HeartPulse"
  },
  {
    id: "award-4",
    year: "2024",
    title: "Pioneer in Laser Lithotripsy & 24/7 Hemodialysis",
    awardedBy: "Purvanchal Medical Association",
    description: "Recognized for introducing state-of-the-art Holmium laser urology and round-the-clock nephrology support in Gorakhpur.",
    iconName: "Sparkles"
  }
];

// -------------------------------------------------------------
// NAVIGATION MENUS CONFIG
// -------------------------------------------------------------
export const TOP_UTILITY_LINKS = [
  { label: "Find a Doctor", href: "/doctors" },
  { label: "Departments", href: "/treatments" },
  { label: "Ayushman Bharat", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Health Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" }
];

export const MAIN_NAV_ITEMS = [
  {
    label: "Departments",
    href: "/treatments",
    children: [
      { label: "Advanced Urology", href: "/treatments/urology" },
      { label: "Nephrology & Renal Care", href: "/treatments/nephrology" },
      { label: "Obstetrics & Gynaecology", href: "/treatments/obstetrics-gynaecology" },
      { label: "24/7 Hemodialysis Unit", href: "/treatments/dialysis" },
      { label: "General & Laparoscopic Surgery", href: "/treatments/general-surgery" },
      { label: "General Medicine", href: "/treatments/medicine" },
      { label: "Pediatrics & NICU", href: "/treatments/pediatrics-nicu" },
      { label: "Radiology & Imaging", href: "/treatments/radiology" },
      { label: "Pathology Laboratory", href: "/treatments/pathology" },
      { label: "24/7 ICU & Critical Care", href: "/treatments/icu" },
      { label: "View All Departments &rarr;", href: "/treatments" }
    ]
  },
  {
    label: "Doctors",
    href: "/doctors",
    children: [
      { label: "Dr. Abhishek Yadav (Urologist)", href: "/doctors/dr-abhishek-yadav" },
      { label: "Dr. Pramila Yadav (Gynaecologist)", href: "/doctors/dr-pramila-yadav" },
      { label: "Dr. Vijay Pratap Singh (Nephrologist)", href: "/doctors/dr-vijay-pratap-singh" },
      { label: "Dr. D. P. Singh (Surgeon)", href: "/doctors/dr-d-p-singh" },
      { label: "Dr. Mahtab Alam Ansari (Physician)", href: "/doctors/dr-mahtab-alam-ansari" },
      { label: "View Full Medical Faculty &rarr;", href: "/doctors" }
    ]
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Ayushman Bharat (PM-JAY)", href: "/services#ayushman" },
      { label: "24/7 Dialysis Services", href: "/treatments/dialysis" },
      { label: "Laser Stone Lithotripsy", href: "/treatments/urology" },
      { label: "Maternity & 3D Laparoscopy", href: "/treatments/obstetrics-gynaecology" },
      { label: "24/7 Emergency & ICU", href: "/emergency" },
      { label: "Pathology & Diagnostics", href: "/demo-lab" }
    ]
  },
  {
    label: "About Us",
    href: "/hospitals",
    children: [
      { label: "Hospital Profile & Vision", href: "/hospitals/rajendra-hospital-gorakhpur" },
      { label: "Photo & Facility Gallery", href: "/gallery" },
      { label: "Awards & Accreditations", href: "/awards" },
      { label: "Patient Testimonials", href: "/testimonials" }
    ]
  },
  {
    label: "Quick Enquiry",
    href: "#enquiry",
    isModalTrigger: true
  }
];
