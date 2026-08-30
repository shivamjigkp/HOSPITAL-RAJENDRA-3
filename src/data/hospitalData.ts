export interface HospitalInfo {
  name: string;
  fullName: string;
  tagline: string;
  subTagline: string;
  email: string;
  phone: string;
  emergencyPhone: string;
  ambulancePhone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  fullAddress: string;
  established: string;
  bedCount: string;
  specialtiesCount: string;
  doctorCount: string;
  patientsTreated: string;
  surgeriesDone: string;
  accreditations: {
    name: string;
    description: string;
    icon: string;
  }[];
}

export interface Department {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  iconName: string;
  image: string;
  headOfDepartment: string;
  features: string[];
  procedures: string[];
  opdTimings: string;
  emergencySupport: boolean;
  technology: string[];
  faqs: { question: string; answer: string }[];
}

export interface Doctor {
  id: string;
  name: string;
  slug: string;
  departmentId: string;
  departmentName: string;
  designation: string;
  qualifications: string;
  experienceYears: number;
  image: string;
  opdSchedule: {
    days: string;
    timing: string;
    room: string;
  }[];
  specializations: string[];
  about: string;
  isFeatured?: boolean;
}

export interface HealthPackage {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
  category: 'Popular' | 'Cardiac' | 'Comprehensive' | 'Women' | 'Senior' | 'Diabetic';
  badge?: string;
  recommendedFor: string;
  testsCount: number;
  fastingRequired: boolean;
  testsIncluded: {
    category: string;
    tests: string[];
  }[];
  consultations: string[];
}

export interface TPAPartner {
  id: string;
  name: string;
  type: 'TPA' | 'Insurance' | 'Corporate' | 'Govt';
  logoPlaceholder: string;
  tollFree: string;
  cashlessSupport: boolean;
}

export interface AcademicProgram {
  id: string;
  code: string;
  title: string;
  type: 'DNB Post Graduate' | 'Fellowship' | 'Nursing' | 'Paramedical';
  seats: number;
  duration: string;
  eligibility: string;
  accreditationBody: string;
  description: string;
  keyHighlights: string[];
}

export interface Testimonial {
  id: string;
  patientName: string;
  age: number;
  city: string;
  treatment: string;
  department: string;
  doctorName: string;
  quote: string;
  story: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  authorDesignation: string;
  publishedDate: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Infrastructure' | 'Operation Theatre' | 'Cath Lab' | 'Critical Care' | 'Wards' | 'Events';
  image: string;
  description: string;
}

// -------------------------------------------------------------
// CORE HOSPITAL DATA
// -------------------------------------------------------------

export const HOSPITAL_INFO: HospitalInfo = {
  name: "Peerless Hospital",
  fullName: "Peerless Hospital & B.K. Roy Research Centre",
  tagline: "Touching Lives with Clinical Excellence and Compassion",
  subTagline: "A 400-bed Tertiary Care Multi-Speciality Medical Hub in Eastern India",
  email: "contact@peerlesshospital.com",
  phone: "+91 33 4011 1222",
  emergencyPhone: "+91 33 2462 2462",
  ambulancePhone: "+91 33 2462 2462",
  whatsappNumber: "+91 98765 43210",
  whatsappUrl: "https://wa.me/919876543210?text=Hello%20Peerless%20Hospital,%20I%20would%20like%20to%20inquire%20about%20your%20services.",
  address: "360, Panchasayar, Garia",
  city: "Kolkata",
  state: "West Bengal",
  pincode: "700094",
  fullAddress: "360, Panchasayar, Garia, Kolkata, West Bengal, India - 700094",
  established: "1994",
  bedCount: "400+",
  specialtiesCount: "35+",
  doctorCount: "160+",
  patientsTreated: "1.5M+",
  surgeriesDone: "120,000+",
  accreditations: [
    {
      name: "NABH Accredited",
      description: "National Accreditation Board for Hospitals & Healthcare Providers for patient safety & highest care protocols",
      icon: "ShieldCheck"
    },
    {
      name: "NABL Certified Lab",
      description: "National Accreditation Board for Testing and Calibration Laboratories for automated pathology & diagnostics",
      icon: "Award"
    },
    {
      name: "ISO 9001:2015",
      description: "Certified Quality Management System for clinical services, patient welfare, and biomedical protocols",
      icon: "CheckCircle2"
    },
    {
      name: "National Board of Examinations (NBE)",
      description: "Recognized institute for DNB Postgraduate Medical Training & Fellowship degrees",
      icon: "GraduationCap"
    }
  ]
};

export const HERO_SLIDES = [
  {
    id: 1,
    badge: "24x7 Tertiary Care Excellence",
    title: "Advanced Healthcare with Human Compassion",
    subtitle: "Over 30 years of clinical leadership in Kolkata with 400+ beds, ultra-modern Cath Lab, 3T MRI, and dedicated trauma units.",
    primaryCta: "Book Appointment",
    primaryLink: "/appointment",
    secondaryCta: "Explore Specialties",
    secondaryLink: "/departments",
    bgImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2000&q=80",
    highlight: "400+ Beds | 35+ Super Specialties | NABH & NABL"
  },
  {
    id: 2,
    badge: "Heart & Vascular Institute",
    title: "World-Class Cardiac Surgery & Angioplasty",
    subtitle: "Round-the-clock emergency primary PCI, advanced electrophysiology, bypass surgery, and dedicated CCU backed by veteran cardiologists.",
    primaryCta: "Consult Cardiologist",
    primaryLink: "/doctors",
    secondaryCta: "Cardiac Health Package",
    secondaryLink: "/health-packages",
    bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=2000&q=80",
    highlight: "Primary PCI in <60 Mins Door-to-Balloon Time"
  },
  {
    id: 3,
    badge: "Institute of Digestive Diseases",
    title: "Comprehensive Gastro, Liver & Endoscopy Care",
    subtitle: "Pioneering therapeutic endoscopies, ERCP, advanced GI oncology, liver transplants, and minimally invasive laparoscopic surgeries.",
    primaryCta: "Book Gastro Specialist",
    primaryLink: "/departments/gastroenterology-hepatology",
    secondaryCta: "View Department",
    secondaryLink: "/departments/gastroenterology-hepatology",
    bgImage: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=2000&q=80",
    highlight: "Eastern India's Premier Referral GI Centre"
  },
  {
    id: 4,
    badge: "Emergency & Critical Care",
    title: "When Every Second Matters, We Are Ready 24x7",
    subtitle: "Rapid-response emergency medicine, advanced ACLS ambulances, dedicated Level 1 Trauma team, and multi-disciplinary ICU beds.",
    primaryCta: "Call 24/7 Helpline",
    primaryLink: "tel:+913324622462",
    secondaryCta: "Emergency Services",
    secondaryLink: "/contact",
    bgImage: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=2000&q=80",
    highlight: "Ambulance Hotline: +91 33 2462 2462"
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: "cardiology",
    slug: "cardiology-cardiac-surgery",
    name: "Cardiology & Cardiac Surgery",
    shortDesc: "Comprehensive cardiac care with digital flat-panel Cath Lab, coronary angioplasty, pacemaker implantation, and adult/pediatric bypass surgery.",
    description: "The Department of Cardiology & Cardiac Surgery at Peerless Hospital is one of Eastern India's most trusted heart centers. Equipped with advanced digital Cath Labs, dedicated Coronary Care Units (CCU), and high-precision cardiac OTs, our expert team manages everything from acute myocardial infarctions to complex coronary revascularization and valve replacements.",
    iconName: "HeartPulse",
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Anirban Roy, MD, DM (Cardiology)",
    features: [
      "24x7 Primary Angioplasty (PCI) with door-to-balloon time < 60 mins",
      "Modern Flat Panel Biplane Cath Lab for Coronary & Peripheral Interventions",
      "Electrophysiology Study (EPS) & RF Ablation for Arrhythmias",
      "Minimally Invasive Cardiac Surgery (MICS) & Off-pump CABG",
      "Pediatric Cardiology & Congenital Heart Defect Repair"
    ],
    procedures: [
      "Coronary Angiography & Stenting",
      "Coronary Artery Bypass Graft (CABG)",
      "Permanent Pacemaker & AICD Implantation",
      "TAVI (Transcatheter Aortic Valve Implantation)",
      "Balloon Mitral Valvuloplasty (BMV)",
      "Carotid & Peripheral Stenting"
    ],
    opdTimings: "Mon - Sat: 9:00 AM - 6:00 PM (Emergency 24x7)",
    emergencySupport: true,
    technology: ["Flat-Panel Digital Cath Lab", "Intravascular Ultrasound (IVUS)", "Fractional Flow Reserve (FFR)", "Echocardiography with 3D/4D Strain imaging"],
    faqs: [
      {
        question: "What is door-to-balloon time for heart attack patients?",
        answer: "Peerless Hospital maintains an average door-to-balloon time under 60 minutes for emergency heart attack patients requiring immediate primary angioplasty."
      },
      {
        question: "Do you have cashless insurance coverage for cardiac surgeries?",
        answer: "Yes, we accept all major TPAs and health insurance providers with immediate cashless desk authorization assistance."
      }
    ]
  },
  {
    id: "orthopaedics",
    slug: "orthopaedics-joint-replacement",
    name: "Orthopaedics & Joint Replacement",
    shortDesc: "Specialized robotic-assisted joint replacement, arthroscopic sports medicine, spinal surgery, and round-the-clock complex trauma reconstruction.",
    description: "The Institute of Orthopaedics at Peerless Hospital delivers world-class bone, joint, and musculoskeletal care. Our surgeons perform computer-navigated and robotic joint replacements, reconstructive surgery, minimally invasive spine surgery, and comprehensive fracture care backed by advanced physical therapy.",
    iconName: "Bone",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Soumen Mukherjee, MS (Ortho), M.Ch (UK)",
    features: [
      "Robotic & Computer-Assisted Knee and Hip Replacement",
      "Keyhole Arthroscopic ACL/PCL ligament reconstruction",
      "Endoscopic and Micro-lumbar Discectomy Spine surgery",
      "Pediatric Orthopaedics and deformity correction",
      "Dedicated Ortho-Rehabilitation and Sports Physiotherapy"
    ],
    procedures: [
      "Total Knee Replacement (TKR)",
      "Total Hip Replacement (THR)",
      "Shoulder Replacement & Rotator Cuff Repair",
      "Arthroscopic Meniscal Surgery",
      "Spinal Fusion & Decompression",
      "Complex Polytrauma Pelvic Reconstruction"
    ],
    opdTimings: "Mon - Sat: 10:00 AM - 7:00 PM",
    emergencySupport: true,
    technology: ["Computer Navigation System", "Karl Storz HD Arthroscopy Towers", "C-Arm Image Intensifiers", "Advanced Bone Densitometry (DEXA)"],
    faqs: [
      {
        question: "How long is the hospital stay after a total knee replacement?",
        answer: "With our fast-track recovery and minimally invasive protocols, most patients are mobilized within 12 hours and discharged within 3 to 4 days."
      }
    ]
  },
  {
    id: "gastroenterology",
    slug: "gastroenterology-hepatology",
    name: "Gastroenterology & Hepatology",
    shortDesc: "Advanced therapeutic endoscopy, ERCP, liver disease management, GI oncology, and state-of-the-art digestive wellness centre.",
    description: "Peerless Hospital is widely acclaimed across Eastern India for its gastroenterology and GI surgical services. We provide comprehensive diagnosis and endoscopic treatments for acid reflux, ulcers, liver cirrhosis, pancreatitis, inflammatory bowel disease (IBD), and gastrointestinal malignancies.",
    iconName: "Stethoscope",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Bikash Sengupta, MD, DM (Gastroenterology)",
    features: [
      "Eastern India's leading referral centre for Therapeutic Endoscopy",
      "Dedicated High-Definition Endoscopy suites with CO2 insufflation",
      "Endoscopic Retrograde Cholangiopancreatography (ERCP)",
      "Specialized Liver Clinic for Fatty Liver & Cirrhosis",
      "Capsule Endoscopy for small bowel disorders"
    ],
    procedures: [
      "Diagnostic & Therapeutic Gastroscopy and Colonoscopy",
      "ERCP for Biliary & Pancreatic Stone Extraction / Stenting",
      "Endoscopic Submucosal Dissection (ESD)",
      "Esophageal Variceal Band Ligation (EVL)",
      "Liver Biopsy and FibroScan testing",
      "GI Bleed Emergency Hemostasis"
    ],
    opdTimings: "Mon - Sat: 9:00 AM - 6:00 PM",
    emergencySupport: true,
    technology: ["Olympus High-Definition Video Endoscopes", "SpyGlass Direct Visualization Cholangioscopy", "FibroScan 502 Touch", "Argon Plasma Coagulation (APC)"],
    faqs: [
      {
        question: "Is endoscopy painful?",
        answer: "No, diagnostic and therapeutic endoscopies at Peerless Hospital are performed under mild, painless sedation monitored by dedicated anaesthesiologists."
      }
    ]
  },
  {
    id: "neurology",
    slug: "neurology-neurosurgery",
    name: "Neurology & Neurosurgery",
    shortDesc: "Comprehensive neuro-intensive care, acute stroke thrombectomy, brain tumor microsurgery, epilepsy care, and spine surgery.",
    description: "Our Neurosciences Institute provides 24x7 multidisciplinary care for stroke, brain trauma, aneurysm, neuro-oncology, Parkinson's disease, and epilepsy. Backed by high-speed 3T MRI, 128-slice CT, and dedicated Neuro-ICU, we ensure rapid recovery for neurological emergencies.",
    iconName: "Activity",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Prabir Chatterjee, M.Ch (Neurosurgery)",
    features: [
      "24x7 Acute Stroke Unit with IV Thrombolysis & Endovascular Thrombectomy",
      "Microscopic & Neuro-Endoscopic Brain Tumor Surgery",
      "Stereotactic Biopsy & Functional Neurosurgery",
      "Comprehensive Video EEG and Sleep Study Lab",
      "Neuro-Rehabilitation with Physiotherapy & Speech Therapy"
    ],
    procedures: [
      "Craniotomy for Brain Tumor & Trauma",
      "Cerebral Aneurysm Clipping & Endovascular Coiling",
      "Minimally Invasive Spinal Discectomy & Fixation",
      "VP Shunt for Hydrocephalus",
      "Deep Brain Stimulation (DBS) evaluation",
      "Carpal Tunnel & Peripheral Nerve Decompression"
    ],
    opdTimings: "Mon - Sat: 10:00 AM - 6:00 PM",
    emergencySupport: true,
    technology: ["Carl Zeiss Neuro Microscope", "Medtronic Neuro-Navigation", "3T Silent MRI", "128-Slice Low Dose CT Scan"],
    faqs: [
      {
        question: "What is the golden hour for stroke intervention?",
        answer: "The first 4.5 hours after onset of stroke symptoms is the crucial golden window where clot-dissolving thrombolysis can reverse paralysis."
      }
    ]
  },
  {
    id: "oncology",
    slug: "oncology-cancer-care",
    name: "Oncology & Cancer Care",
    shortDesc: "Holistic cancer management comprising surgical oncology, medical oncology, targeted chemotherapy, and dedicated tumor board review.",
    description: "The Oncology Department at Peerless Hospital follows global evidence-based guidelines for cancer diagnosis, staging, surgical excision, and adjuvant chemotherapies. Our multi-disciplinary tumor board brings together surgeons, medical oncologists, and pathologists for personalized patient treatment.",
    iconName: "ShieldAlert",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Sunita Banerjee, MD (Med Onc), DNB",
    features: [
      "Multi-Disciplinary Tumor Board review for personalized cancer protocols",
      "Day Care Chemotherapy Unit with laminar airflow bio-safety hoods",
      "Advanced Surgical Oncology for Head & Neck, Breast, GI, and Gynaec cancers",
      "Immunotherapy and Molecular Targeted Therapeutics",
      "Palliative Care and Pain Management Clinic"
    ],
    procedures: [
      "Oncological Resections & Organ Preserving Surgeries",
      "Sentinel Lymph Node Biopsy",
      "Chemo Port Implantation & Maintenance",
      "HIPEC (Hyperthermic Intraperitoneal Chemotherapy)",
      "Fine Needle Aspiration Cytology (FNAC) & Image Guided Biopsy"
    ],
    opdTimings: "Mon - Sat: 10:00 AM - 5:00 PM",
    emergencySupport: true,
    technology: ["Day Care Chemo Infusion Suite", "Automated Immunohistochemistry (IHC) Lab", "Frozen Section Rapid Histopathology"],
    faqs: [
      {
        question: "Can chemotherapy be taken in day-care without overnight admission?",
        answer: "Yes, our modern Day Care Chemotherapy unit allows patients to receive scheduled infusions comfortably and return home the same day."
      }
    ]
  },
  {
    id: "nephrology",
    slug: "nephrology-dialysis",
    name: "Nephrology & Dialysis Unit",
    shortDesc: "Round-the-clock hemodialysis with ultrapure RO water, acute kidney failure care, peritoneal dialysis, and kidney disease clinics.",
    description: "The Department of Nephrology provides specialized care for chronic kidney disease (CKD), acute kidney injury, diabetic nephropathy, and electrolyte imbalances. Our state-of-the-art Dialysis Unit operates 24x7 with dedicated machines for seropositive and ICU bedside dialysis.",
    iconName: "Droplets",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Dipankar Ghosh, MD, DM (Nephrology)",
    features: [
      "24x7 Ultra-modern Hemodialysis Unit with 25+ stations",
      "Online Hemodiafiltration (HDF) and CRRT for critically ill patients",
      "Continuous Ambulatory Peritoneal Dialysis (CAPD) training & support",
      "Permanent Hemodialysis Catheter (Permacath) Insertion",
      "Pre-kidney transplant workup and post-transplant follow-up"
    ],
    procedures: [
      "Maintenance Hemodialysis (MHD)",
      "Continuous Renal Replacement Therapy (CRRT)",
      "AV Fistula creation and surveillance",
      "Ultrasound-Guided Percutaneous Renal Biopsy",
      "Plasmapheresis for autoimmune kidney diseases"
    ],
    opdTimings: "Mon - Sat: 8:00 AM - 8:00 PM (Dialysis 24x7)",
    emergencySupport: true,
    technology: ["Fresenius 4008S Hemodialysis machines", "Double Stage RO Water Purification Plant", "Bedside Mobile Dialysis in ICUs"],
    faqs: [
      {
        question: "Is dialysis available during emergencies at night?",
        answer: "Yes, our dialysis center operates round the clock with on-duty nephrologists and certified dialysis technicians."
      }
    ]
  },
  {
    id: "criticalcare",
    slug: "critical-care-icu",
    name: "Critical Care (ICU / CCU / NICU)",
    shortDesc: "High-dependency multi-disciplinary intensive care units with 1:1 nurse-to-patient ratio, advanced ventilators, and ECMO readiness.",
    description: "Our Critical Care Department comprises Medical ICU, Surgical ICU, Coronary Care Unit, and Neonatal/Pediatric ICU. Supervised 24x7 by dedicated intensivists, we deliver life-saving interventions for sepsis, ARDS, multiorgan failure, post-op major surgeries, and severe trauma.",
    iconName: "Stethoscope",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Tanmoy Sengupta, MD, IDCCM (Critical Care)",
    features: [
      "80+ Dedicated Intensive Care Beds across specialized units",
      "Advanced Invasive & Non-Invasive Mechanical Ventilation",
      "Continuous Hemodynamic Monitoring & Bedside Sonography",
      "Stringent Infection Control & HEPA Filtered Positive/Negative Isolation Rooms",
      "Dedicated Extracorporeal Membrane Oxygenation (ECMO) capability"
    ],
    procedures: [
      "Endotracheal Intubation & Percutaneous Tracheostomy",
      "Central Venous & Arterial Line Catheterization",
      "Bedside Bronchoscopy & Echocardiography",
      "Prone Ventilation for Severe ARDS",
      "Targeted Temperature Management for Post-Cardiac Arrest"
    ],
    opdTimings: "24 Hours Emergency & Inpatient Services",
    emergencySupport: true,
    technology: ["Drager & Hamilton High-End Ventilators", "Philips Central Multi-para Monitors", "Bedside Ultrasound & Blood Gas Analyzers"],
    faqs: [
      {
        question: "What are the visiting hours for ICU family members?",
        answer: "To safeguard patient recovery and minimize infection risk, ICU visiting hours are 11:30 AM - 12:30 PM and 5:00 PM - 6:00 PM daily."
      }
    ]
  },
  {
    id: "paediatrics",
    slug: "paediatrics-neonatology",
    name: "Paediatrics & Neonatology",
    shortDesc: "Compassionate child healthcare from newborn baby care (Level 3 NICU) to adolescent medicine, vaccination, and pediatric surgery.",
    description: "The Department of Paediatrics provides nurturing and advanced healthcare for children from birth to 18 years. Our Level 3 Neonatal Intensive Care Unit (NICU) is equipped to care for extreme preterm babies, respiratory distress, and neonatal jaundice with gentle warmth and clinical precision.",
    iconName: "Baby",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80",
    headOfDepartment: "Dr. Meenakshi Dutt, MD, DCH (Paediatrics)",
    features: [
      "Level-3 Tertiary NICU for Preterm and Low Birth Weight Neonates",
      "Pediatric Intensive Care Unit (PICU) for critically ill children",
      "Well Baby Clinic and Comprehensive Vaccination Center",
      "Pediatric Pulmonology, Allergy & Asthma Clinic",
      "Minimally Invasive Pediatric Surgery"
    ],
    procedures: [
      "Surfactant Therapy & High-Frequency Oscillatory Ventilation",
      "Phototherapy & Exchange Transfusion for Neonatal Jaundice",
      "Childhood Asthma Management & Pulmonary Function Testing",
      "Pediatric Hernia, Appendicitis, and Congenital Anomaly Repair"
    ],
    opdTimings: "Mon - Sat: 9:00 AM - 7:00 PM",
    emergencySupport: true,
    technology: ["Giraffe Incubators & Radiant Warmers", "Neonatal High-Frequency Ventilators", "Non-invasive Bilirubinometers"],
    faqs: [
      {
        question: "Is emergency pediatric care available at night?",
        answer: "Yes, our pediatric emergency team and resident pediatricians are available in-house 24x7."
      }
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-anirban-roy",
    name: "Dr. Anirban Roy",
    slug: "dr-anirban-roy",
    departmentId: "cardiology",
    departmentName: "Cardiology & Cardiac Surgery",
    designation: "Senior Consultant Cardiologist & Director Cath Lab",
    qualifications: "MBBS, MD (General Medicine), DM (Cardiology), FSCAI",
    experienceYears: 24,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Mon, Wed, Fri", timing: "10:00 AM - 2:00 PM", room: "OPD 104" },
      { days: "Tue, Thu", timing: "4:00 PM - 7:00 PM", room: "OPD 104" }
    ],
    specializations: ["Complex Coronary Angioplasty", "Radial Interventions", "Pacemakers & ICD", "Heart Failure Management"],
    about: "Dr. Anirban Roy has over two decades of clinical experience having performed over 14,000 diagnostic and interventional coronary procedures with outstanding outcomes.",
    isFeatured: true
  },
  {
    id: "dr-soumen-mukherjee",
    name: "Dr. Soumen Mukherjee",
    slug: "dr-soumen-mukherjee",
    departmentId: "orthopaedics",
    departmentName: "Orthopaedics & Joint Replacement",
    designation: "Lead Consultant Orthopaedic & Joint Replacement Surgeon",
    qualifications: "MBBS, MS (Orthopaedics), M.Ch Orth (Dundee, UK), AO Fellow",
    experienceYears: 22,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Mon, Tue, Thu, Sat", timing: "11:00 AM - 3:00 PM", room: "OPD 208" }
    ],
    specializations: ["Robotic Knee Replacement", "Total Hip Arthroplasty", "Complex Revision Surgeries", "Arthroscopic Reconstruction"],
    about: "Dr. Soumen Mukherjee is a pioneer in computer-navigated and robotic joint replacements in Kolkata, helping thousands of arthritis patients walk pain-free.",
    isFeatured: true
  },
  {
    id: "dr-b-sengupta",
    name: "Dr. Bikash Sengupta",
    slug: "dr-b-sengupta",
    departmentId: "gastroenterology",
    departmentName: "Gastroenterology & Hepatology",
    designation: "Senior Consultant Gastroenterologist & Hepatologist",
    qualifications: "MBBS, MD (Medicine), DM (Gastroenterology), FACG",
    experienceYears: 20,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Mon, Wed, Fri", timing: "9:00 AM - 1:00 PM", room: "OPD 302" },
      { days: "Sat", timing: "2:00 PM - 5:00 PM", room: "OPD 302" }
    ],
    specializations: ["Advanced Therapeutic Endoscopy", "ERCP & SpyGlass", "Liver Cirrhosis & Fatty Liver", "IBD & Colon Cancer Screening"],
    about: "Dr. Bikash Sengupta is renowned for his clinical expertise in challenging gastrointestinal bleedings, bile duct stone extraction, and hepatology.",
    isFeatured: true
  },
  {
    id: "dr-prabir-chatterjee",
    name: "Dr. Prabir Chatterjee",
    slug: "dr-prabir-chatterjee",
    departmentId: "neurology",
    departmentName: "Neurology & Neurosurgery",
    designation: "Chief Neurosurgeon & Spine Specialist",
    qualifications: "MBBS, MS (General Surgery), M.Ch (Neurosurgery), FINR",
    experienceYears: 26,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Tue, Thu, Sat", timing: "10:00 AM - 2:00 PM", room: "OPD 410" }
    ],
    specializations: ["Brain Tumor Microsurgery", "Aneurysm Clipping", "Minimally Invasive Spine Surgery", "Trauma Neurocritical Care"],
    about: "Dr. Prabir Chatterjee has led pioneering neurosurgical operations with high success rates across brain tumors, cerebral aneurysms, and acute spinal trauma.",
    isFeatured: true
  },
  {
    id: "dr-sunita-banerjee",
    name: "Dr. Sunita Banerjee",
    slug: "dr-sunita-banerjee",
    departmentId: "oncology",
    departmentName: "Oncology & Cancer Care",
    designation: "Senior Consultant Medical Oncologist",
    qualifications: "MBBS, MD (Medicine), DNB (Medical Oncology), ESMO Certified",
    experienceYears: 18,
    image: "https://images.unsplash.com/photo-1594824813591-912f71661665?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Mon, Wed, Thu", timing: "11:00 AM - 4:00 PM", room: "OPD 501" }
    ],
    specializations: ["Targeted Cancer Therapy", "Immunotherapy", "Breast & Gynecological Cancers", "Hematological Malignancies"],
    about: "Dr. Sunita Banerjee provides compassionate cancer therapeutics adhering to international NCCN & ESMO guidelines with focused patient counseling.",
    isFeatured: true
  },
  {
    id: "dr-dipankar-ghosh",
    name: "Dr. Dipankar Ghosh",
    slug: "dr-dipankar-ghosh",
    departmentId: "nephrology",
    departmentName: "Nephrology & Dialysis Unit",
    designation: "Senior Consultant Nephrologist & Renal Transplant Physician",
    qualifications: "MBBS, MD (Medicine), DM (Nephrology), FISN",
    experienceYears: 19,
    image: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Mon to Fri", timing: "1:00 PM - 5:00 PM", room: "OPD 215" }
    ],
    specializations: ["Chronic Kidney Disease (CKD)", "Hemodiafiltration", "Glomerular Diseases", "Hypertensive Nephrosclerosis"],
    about: "Dr. Dipankar Ghosh directs the high-volume dialysis program and manages complex acute renal failure cases with clinical excellence.",
    isFeatured: false
  },
  {
    id: "dr-tanmoy-sengupta",
    name: "Dr. Tanmoy Sengupta",
    slug: "dr-tanmoy-sengupta",
    departmentId: "criticalcare",
    departmentName: "Critical Care (ICU / CCU / NICU)",
    designation: "Director - Critical Care Medicine & Trauma",
    qualifications: "MBBS, MD (Anaesthesiology), IDCCM, EDIC (Europe)",
    experienceYears: 21,
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Inpatient & Emergency Service", timing: "24x7 Round The Clock", room: "ICU Block A" }
    ],
    specializations: ["Sepsis & Septic Shock", "ARDS & Mechanical Ventilation", "Hemodynamic Monitoring", "ECMO Management"],
    about: "Dr. Tanmoy Sengupta has mentored dozens of DNB Critical Care fellows and coordinates multidisciplinary life support in our 80-bed ICU complex.",
    isFeatured: false
  },
  {
    id: "dr-meenakshi-dutt",
    name: "Dr. Meenakshi Dutt",
    slug: "dr-meenakshi-dutt",
    departmentId: "paediatrics",
    departmentName: "Paediatrics & Neonatology",
    designation: "Senior Consultant Paediatrician & Neonatologist",
    qualifications: "MBBS, DCH, MD (Paediatrics), Fellowship in Neonatology (UK)",
    experienceYears: 17,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    opdSchedule: [
      { days: "Mon to Sat", timing: "10:00 AM - 1:00 PM", room: "OPD 112" }
    ],
    specializations: ["Preterm Neonatal Care", "Pediatric Nutrition & Growth", "Childhood Asthma & Allergies", "Routine Immunization"],
    about: "Dr. Meenakshi Dutt is cherished for her warm bedside manner and clinical mastery in saving extreme low birth weight infants.",
    isFeatured: true
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: "executive-health-check",
    name: "Peerless Executive Health Check",
    tagline: "Comprehensive whole-body diagnostic assessment for busy working professionals and executives.",
    price: 4999,
    originalPrice: 7500,
    category: "Popular",
    badge: "Most Popular",
    recommendedFor: "Men & Women aged 30-55 seeking an annual preventive health overview.",
    testsCount: 42,
    fastingRequired: true,
    testsIncluded: [
      {
        category: "Complete Blood Profile",
        tests: ["CBC with ESR & Platelet Count", "Blood Grouping & Rh Typing", "Peripheral Blood Smear"]
      },
      {
        category: "Diabetes & Metabolic Panel",
        tests: ["Fasting Blood Glucose", "HbA1c (3-month average sugar)", "Post-Prandial Blood Sugar"]
      },
      {
        category: "Lipid & Heart Profile",
        tests: ["Total Cholesterol", "HDL, LDL & VLDL Cholesterol", "Triglycerides", "Resting 12-Lead ECG"]
      },
      {
        category: "Liver & Kidney Function",
        tests: ["Bilirubin (Total & Direct)", "SGOT / SGPT / ALP", "Total Protein & Albumin", "Serum Creatinine", "Blood Urea Nitrogen", "Uric Acid", "Complete Routine Urine Analysis"]
      },
      {
        category: "Diagnostic Radiology",
        tests: ["Digital Chest X-Ray (PA View)", "Whole Abdomen & Pelvis Ultrasound (USG)"]
      }
    ],
    consultations: [
      "Consultation with Senior Consultant Physician",
      "Consultation with Diet & Nutrition Specialist",
      "Eye & Dental Screening"
    ]
  },
  {
    id: "comprehensive-cardiac-check",
    name: "Advanced Cardiac Wellness Package",
    tagline: "In-depth heart evaluation designed to detect silent coronary artery blockages and cardiac risks early.",
    price: 6499,
    originalPrice: 9800,
    category: "Cardiac",
    badge: "Heart Care",
    recommendedFor: "Individuals with family history of heart disease, hypertension, diabetes, or chest discomfort.",
    testsCount: 38,
    fastingRequired: true,
    testsIncluded: [
      {
        category: "Specialized Cardiac Investigations",
        tests: ["12-Lead Resting ECG", "2D Echocardiography with Color Doppler", "TMT (Treadmill Stress Test)", "Serum Homocysteine / hs-CRP"]
      },
      {
        category: "Lipid & Coronary Risk Profile",
        tests: ["Complete Lipid Profile (Total, HDL, LDL, VLDL, Triglycerides, TC/HDL ratio)"]
      },
      {
        category: "Diabetes & Renal Markers",
        tests: ["Fasting Blood Sugar", "HbA1c", "Serum Creatinine & Blood Urea", "Serum Electrolytes (Na, K, Cl)"]
      },
      {
        category: "General Health & Imaging",
        tests: ["Complete Hemogram (CBC)", "Chest X-Ray Digital", "Urine Routine & Microscopic"]
      }
    ],
    consultations: [
      "Detailed Evaluation & Prescription by Senior Cardiologist",
      "Dietary counseling for heart wellness and low sodium regimen"
    ]
  },
  {
    id: "well-woman-check",
    name: "Peerless Well Woman Screening",
    tagline: "Tailored health assessment focusing on hormonal balance, cervical screening, breast health, and bone density.",
    price: 5299,
    originalPrice: 8000,
    category: "Women",
    badge: "Women's Health",
    recommendedFor: "Women aged 25+ for breast, pelvic, thyroid, and metabolic health.",
    testsCount: 36,
    fastingRequired: true,
    testsIncluded: [
      {
        category: "Gynaecological & Cancer Screening",
        tests: ["Pap Smear (Cervical Cancer Screening)", "Bilateral Mammography / Sonomammography", "USG Pelvis"]
      },
      {
        category: "Hormonal & Thyroid Profile",
        tests: ["Thyroid Profile (TSH, Free T3, Free T4)", "Serum Ferritin & Iron Studies", "Vitamin D3 & Vitamin B12 Levels"]
      },
      {
        category: "Bone & Metabolic Markers",
        tests: ["Serum Calcium & Phosphorus", "HbA1c & Fasting Glucose", "Lipid Profile"]
      },
      {
        category: "Routine Organ Function",
        tests: ["Complete Hemogram", "Liver Function Test", "Kidney Function Test", "Urine Routine"]
      }
    ],
    consultations: [
      "Consultation with Senior Consultant Gynaecologist",
      "Clinical Breast Examination",
      "Diet & Lifestyle Consultation"
    ]
  },
  {
    id: "diabetic-care-package",
    name: "Comprehensive Diabetic Care",
    tagline: "Holistic screening to safeguard diabetic patients against retinopathy, nephropathy, neuropathy, and cardiac ailments.",
    price: 3999,
    originalPrice: 6000,
    category: "Diabetic",
    badge: "Diabetes Care",
    recommendedFor: "Type 1 & Type 2 diabetics or pre-diabetic patients for regular monitoring.",
    testsCount: 30,
    fastingRequired: true,
    testsIncluded: [
      {
        category: "Diabetic & Metabolic Markers",
        tests: ["Fasting Blood Sugar (FBS)", "Post-Prandial Blood Sugar (PPBS)", "HbA1c with Average Blood Glucose (eAG)"]
      },
      {
        category: "End-Organ Protection Tests",
        tests: ["Urine Microalbumin / Creatinine Ratio", "Serum Creatinine & eGFR", "Serum Uric Acid", "Fundoscopy / Retinal Eye Examination"]
      },
      {
        category: "Cardiovascular & Lipid Screen",
        tests: ["Lipid Profile (Full)", "Resting 12-Lead ECG", "Biothesiometry (Diabetic Foot Neuropathy Screen)"]
      }
    ],
    consultations: [
      "Consultation with Senior Diabetologist / Endocrinologist",
      "Diabetic Foot & Podiatry Assessment",
      "Personalized Diabetic Diet Planning"
    ]
  },
  {
    id: "senior-citizen-wellness",
    name: "Senior Citizen Golden Care",
    tagline: "Dedicated geriatric health checkup designed with extra care, mobility support, and multi-organ review.",
    price: 5899,
    originalPrice: 8900,
    category: "Senior",
    badge: "Senior Special",
    recommendedFor: "Elders aged 60+ for comprehensive health surveillance and joint/cardiac review.",
    testsCount: 45,
    fastingRequired: true,
    testsIncluded: [
      {
        category: "Cardiac, Pulmonary & Brain",
        tests: ["12-Lead ECG", "2D Echo Doppler", "Chest X-Ray Digital", "Audiometry (Hearing Screen)"]
      },
      {
        category: "Bone & Joint Screen",
        tests: ["DEXA Bone Mineral Density Scan", "Serum Calcium", "Vitamin D3", "Serum Uric Acid"]
      },
      {
        category: "Prostate / Pelvic Screen",
        tests: ["PSA (For Men - Prostate Specific Antigen)", "USG Whole Abdomen & Pelvis with Post-Void Residual"]
      },
      {
        category: "Complete Biochemistry",
        tests: ["CBC", "Lipid Profile", "Liver & Kidney Panel", "HbA1c", "Stool Occult Blood"]
      }
    ],
    consultations: [
      "Consultation with Senior Geriatric Specialist",
      "Orthopaedic / Joint Review",
      "Ophthalmology & Hearing Screening"
    ]
  }
];

export const TPA_PARTNERS: TPAPartner[] = [
  { id: "star-health", name: "Star Health & Allied Insurance", type: "Insurance", logoPlaceholder: "SH", tollFree: "1800 425 2255", cashlessSupport: true },
  { id: "medi-assist", name: "Medi Assist TPA", type: "TPA", logoPlaceholder: "MA", tollFree: "1800 425 9449", cashlessSupport: true },
  { id: "hdfc-ergo", name: "HDFC ERGO Health Insurance", type: "Insurance", logoPlaceholder: "HE", tollFree: "1800 266 6444", cashlessSupport: true },
  { id: "icici-lombard", name: "ICICI Lombard General Insurance", type: "Insurance", logoPlaceholder: "IL", tollFree: "1800 2666", cashlessSupport: true },
  { id: "paramount-tpa", name: "Paramount Health Services TPA", type: "TPA", logoPlaceholder: "PH", tollFree: "1800 22 66 55", cashlessSupport: true },
  { id: "vidal-health", name: "Vidal Health TPA", type: "TPA", logoPlaceholder: "VH", tollFree: "1800 425 8885", cashlessSupport: true },
  { id: "care-health", name: "Care Health Insurance (Religare)", type: "Insurance", logoPlaceholder: "CH", tollFree: "1800 102 4488", cashlessSupport: true },
  { id: "niva-bupa", name: "Niva Bupa Health Insurance (Max Bupa)", type: "Insurance", logoPlaceholder: "NB", tollFree: "1860 500 8888", cashlessSupport: true },
  { id: "heritage-tpa", name: "Heritage Health Insurance TPA", type: "TPA", logoPlaceholder: "HH", tollFree: "1800 345 3477", cashlessSupport: true },
  { id: "raksha-tpa", name: "Raksha Health Insurance TPA", type: "TPA", logoPlaceholder: "RH", tollFree: "1800 180 1444", cashlessSupport: true },
  { id: "mdindia-tpa", name: "MDIndia Health Insurance TPA", type: "TPA", logoPlaceholder: "MD", tollFree: "1800 233 1166", cashlessSupport: true },
  { id: "wb-swasthya-sathi", name: "Swasthya Sathi Scheme (Govt of WB)", type: "Govt", logoPlaceholder: "SS", tollFree: "1800 345 5384", cashlessSupport: true }
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: "dnb-gen-med",
    code: "DNB-MED",
    title: "DNB in General Medicine",
    type: "DNB Post Graduate",
    seats: 4,
    duration: "3 Years (Post MBBS) / 2 Years (Post Diploma)",
    eligibility: "NEET-PG qualified candidates through Central Counseling by National Board of Examinations (NBE).",
    accreditationBody: "National Board of Examinations in Medical Sciences (NBEMS), New Delhi",
    description: "Intensive clinical training covering internal medicine, acute care, cardiology, gastroenterology, nephrology, and ICU rotations with active bedside mentorship.",
    keyHighlights: [
      "Exposure to 400+ indoor beds and heavy clinical case diversity",
      "Regular journal clubs, mortality-morbidity audits, and case presentations",
      "State-of-the-art medical library with access to PubMed, UpToDate, and ClinicalKey",
      "High pass rates in NBEMS final exit examinations"
    ]
  },
  {
    id: "dnb-gen-surg",
    code: "DNB-SURG",
    title: "DNB in General Surgery",
    type: "DNB Post Graduate",
    seats: 3,
    duration: "3 Years",
    eligibility: "NEET-PG qualified through NBE Counseling.",
    accreditationBody: "NBEMS, New Delhi",
    description: "Hands-on surgical residency providing thorough competence in open, laparoscopic, trauma, and oncological procedures.",
    keyHighlights: [
      "Rigorous OT exposure with 10 modular laminar-flow operation suites",
      "Endotrainers and laparoscopic simulation workshops",
      "Dedicated trauma and emergency surgery rotations",
      "Publication guidance in indexed international surgical journals"
    ]
  },
  {
    id: "dnb-ortho",
    code: "DNB-ORTHO",
    title: "DNB in Orthopaedic Surgery",
    type: "DNB Post Graduate",
    seats: 2,
    duration: "3 Years",
    eligibility: "NEET-PG merit list as mandated by NBE.",
    accreditationBody: "NBEMS, New Delhi",
    description: "Training in joint reconstruction, arthroscopy, spine surgery, pediatric orthopaedics, and complex pelvic trauma.",
    keyHighlights: [
      "High volume of robotic joint replacement cases",
      "Participation in international AO trauma training modules",
      "Advanced cadaveric workshop sponsorships"
    ]
  },
  {
    id: "dnb-paed",
    code: "DNB-PAED",
    title: "DNB in Paediatrics",
    type: "DNB Post Graduate",
    seats: 2,
    duration: "3 Years",
    eligibility: "NEET-PG qualification through Central Allotment.",
    accreditationBody: "NBEMS, New Delhi",
    description: "Comprehensive training in general pediatrics, Level-3 NICU care, PICU, pediatric emergencies, and developmental milestones.",
    keyHighlights: [
      "Hands-on neonatal resuscitation in high-risk deliveries",
      "Experience with extreme low birth weight preemies",
      "Subspecialty exposure in pediatric nephrology, neurology, and cardiology"
    ]
  },
  {
    id: "peerless-nursing-college",
    code: "NURS-BSC",
    title: "B.Sc & M.Sc Nursing Programs",
    type: "Nursing",
    seats: 60,
    duration: "4 Years (B.Sc) / 2 Years (M.Sc)",
    eligibility: "10+2 with PCB & English (min 50%) via JENPAS-UG / WBJEEB entrance examination.",
    accreditationBody: "Indian Nursing Council (INC) & West Bengal University of Health Sciences (WBUHS)",
    description: "Peerless College of Nursing is one of Eastern India's top nursing institutions, molding empathetic, clinically skilled nurses with 100% campus placement.",
    keyHighlights: [
      "Direct hands-on clinical rotations across all hospital ICUs, OTs, and wards",
      "Modern simulation labs, anatomical models, and smart classrooms",
      "Spacious on-campus hostel facility with tight security",
      "100% placement track record in leading hospital networks in India and abroad"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    patientName: "Subrata Ganguly",
    age: 58,
    city: "Salt Lake, Kolkata",
    treatment: "Emergency Angioplasty (Primary PCI)",
    department: "Cardiology",
    doctorName: "Dr. Anirban Roy",
    quote: "The emergency team took me straight to the Cath Lab within 15 minutes of arrival. Dr. Roy and his team gave me a second life!",
    story: "I had severe chest pain and breathlessness around midnight. My family rushed me to Peerless Hospital Emergency. Within 40 minutes, two stents were implanted. The nursing care in the CCU was world-class.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-2",
    patientName: "Manju Sharma",
    age: 64,
    city: "Howrah",
    treatment: "Bilateral Robotic Knee Replacement",
    department: "Orthopaedics",
    doctorName: "Dr. Soumen Mukherjee",
    quote: "I was bedridden due to severe osteoarthritis. Today, 3 months post-surgery, I am walking comfortably and climbing stairs without pain.",
    story: "Dr. Soumen Mukherjee explained the robotic precision procedure patiently to me and my son. The physiotherapy team had me standing on day 2. The entire cashless TPA approval was smooth.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-3",
    patientName: "Amitabha Bhattacharya",
    age: 49,
    city: "Jadavpur, Kolkata",
    treatment: "Therapeutic ERCP & Gallstone Extraction",
    department: "Gastroenterology",
    doctorName: "Dr. Bikash Sengupta",
    quote: "Peerless Hospital's Gastro department is truly the best in Kolkata. The procedure was completely painless under sedation.",
    story: "I had severe jaundice caused by a common bile duct stone. Dr. Sengupta successfully removed the stone endoscopically without open surgery. Discharged in 36 hours in total comfort.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-4",
    patientName: "Debolina & Rahul Roy",
    age: 32,
    city: "Garia, Kolkata",
    treatment: "Preterm Delivery & NICU Care",
    department: "Paediatrics & Neonatology",
    doctorName: "Dr. Meenakshi Dutt",
    quote: "Our baby girl was born at 30 weeks weighing just 1.1 kg. The NICU team treated our daughter like their own child.",
    story: "The 4 weeks in the NICU were emotional, but Dr. Dutt and the neonatal nurses provided constant reassurance. Today our daughter is 1 year old, healthy, and thriving.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "preventing-heart-attacks-in-young-adults",
    slug: "preventing-heart-attacks-in-young-adults",
    title: "Rising Heart Attacks in Young Adults: Warning Signs & Prevention",
    excerpt: "Why are people in their 30s and 40s increasingly experiencing cardiac events? Understanding subtle symptoms and essential lifestyle modifications.",
    content: "Cardiovascular disease is no longer an illness confined to senior citizens. In recent years, hospitals across Eastern India have witnessed a noticeable rise in heart attacks among individuals aged 30 to 45.\n\n### What is Driving This Trend?\n1. **Sedentary Lifestyle & Screen Time**: Prolonged desk hours combined with lack of aerobic exercise contribute to early arterial plaque formation.\n2. **Chronic Stress & Sleep Deprivation**: Elevated cortisol levels and high blood pressure significantly accelerate coronary artery stress.\n3. **Dietary Factors**: Excess processed carbohydrates, trans fats, and hidden sodium cause early insulin resistance and dyslipidemia.\n4. **Tobacco & Vaping**: Smoking remains one of the primary culprits triggering sudden coronary artery vasospasms.\n\n### Warning Signs You Must Never Ignore\n- Discomfort, tightness, or burning in the chest that radiates to the jaw, neck, or left arm\n- Unexplained cold sweating during resting hours\n- Sudden shortness of breath while climbing just one flight of stairs\n- Persistent unexplained heartburn or indigestion not relieved by antacids\n\n### Preventive Steps to Take Today\n- Schedule an annual cardiac wellness checkup including Lipid profile, HbA1c, and ECG starting at age 30.\n- Engage in at least 150 minutes of moderate aerobic exercise (brisk walking, swimming, cycling) per week.\n- Keep your blood pressure below 120/80 mmHg and BMI under 24.9 kg/m2.",
    category: "Cardiology & Heart Health",
    authorName: "Dr. Anirban Roy",
    authorDesignation: "Director - Interventional Cardiology",
    publishedDate: "October 14, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
    tags: ["Heart Care", "Preventive Health", "Cardiology", "Lifestyle"]
  },
  {
    id: "robotic-knee-replacement-benefits",
    slug: "robotic-knee-replacement-benefits",
    title: "How Robotic-Assisted Knee Replacement is Transforming Recovery",
    excerpt: "Discover how sub-millimeter precision in robotic joint surgery leads to less bone loss, minimal tissue trauma, and same-day walking.",
    content: "For decades, severe osteoarthritis left patients struggling with debilitating knee pain and stiffness. While traditional joint replacement has a strong track record, the advent of robotic-assisted surgery has elevated precision to an unprecedented level.\n\n### How Does Robotic Joint Surgery Work?\nBefore surgery, a 3D virtual model of your specific knee anatomy is generated. During the procedure, the robotic arm guides the surgeon with sub-millimeter accuracy, ensuring that implants are aligned with perfect tension balance on surrounding ligaments.\n\n### Key Advantages for Patients:\n- **Preservation of Healthy Bone**: Only the damaged cartilage and bone are shaved off, preserving maximum natural bone stock.\n- **Minimal Soft Tissue Trauma**: Less surgical cutting means noticeably reduced post-operative swelling and pain.\n- **Faster Rehabilitation**: Most patients stand up and take assisted steps within 12 to 24 hours after surgery.\n- **Enhanced Implant Longevity**: Accurate alignment distributes body weight evenly, reducing wear and tear over decades.",
    category: "Orthopaedics & Joint Care",
    authorName: "Dr. Soumen Mukherjee",
    authorDesignation: "Lead Consultant - Orthopaedics & Arthroplasty",
    publishedDate: "November 02, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    tags: ["Orthopaedics", "Knee Replacement", "Robotic Surgery", "Joint Health"]
  },
  {
    id: "fatty-liver-disease-silent-epidemic",
    slug: "fatty-liver-disease-silent-epidemic",
    title: "Non-Alcoholic Fatty Liver Disease (NAFLD): The Silent Epidemic",
    excerpt: "Fatty liver often shows zero early symptoms yet can silently progress to cirrhosis. Learn how a simple ultrasound or FibroScan can save your liver.",
    content: "Non-Alcoholic Fatty Liver Disease (NAFLD), now commonly referred to as MASLD (Metabolic Dysfunction-Associated Steatotic Liver Disease), affects an estimated 1 in 3 adults in urban India.\n\n### Why is it Called 'Silent'?\nThe liver does not have pain nerves in its parenchyma. Consequently, fat accumulation can silently build up for years without causing noticeable jaundice or acute abdominal pain until significant fibrosis or cirrhosis develops.\n\n### Who is at Risk?\n- People with central abdominal obesity (excess waist circumference)\n- Individuals with Type 2 Diabetes or pre-diabetes\n- Those with high triglycerides and low HDL cholesterol\n- Individuals consuming high quantities of sweetened beverages and refined flours\n\n### How is It Diagnosed?\nA routine ultrasound of the whole abdomen is the most common first step. To assess the exact degree of liver stiffness and fat percentage non-invasively, a **FibroScan** test is recommended.",
    category: "Gastroenterology & Liver Care",
    authorName: "Dr. Bikash Sengupta",
    authorDesignation: "Senior Consultant - Hepatology",
    publishedDate: "December 18, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    tags: ["Liver Health", "Gastroenterology", "Fatty Liver", "Wellness"]
  },
  {
    id: "stroke-golden-hour-actions",
    slug: "stroke-golden-hour-actions",
    title: "Understanding the Stroke 'Golden Hour' & the BE-FAST Rule",
    excerpt: "Time is Brain: Every minute of stroke delay kills nearly 2 million brain cells. Here is how recognizing BE-FAST can save your loved one from permanent paralysis.",
    content: "When blood supply to a portion of the brain is interrupted—either by a clot (ischemic stroke) or a burst blood vessel (hemorrhagic stroke)—brain cells begin to die rapidly due to oxygen starvation.\n\n### The BE-FAST Rule for Stroke Recognition:\n- **B (Balance)**: Sudden loss of balance or coordination\n- **E (Eyes)**: Sudden loss of vision in one or both eyes\n- **F (Face)**: Facial drooping on one side when smiling\n- **A (Arms)**: Arm weakness or drifting downwards when raising both arms\n- **S (Speech)**: Slurred speech or difficulty understanding sentences\n- **T (Time)**: Time to call **+91 33 2462 2462** immediately!\n\n### Why Go to a Stroke-Ready Hospital?\nNot every medical center has 24x7 CT scans and interventional neurologists. Peerless Hospital has a dedicated Acute Stroke Protocol that allows immediate CT scanning and IV thrombolytic medication within minutes of emergency arrival.",
    category: "Neurosciences & Stroke",
    authorName: "Dr. Prabir Chatterjee",
    authorDesignation: "Chief of Neurosurgery",
    publishedDate: "January 10, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
    tags: ["Stroke Care", "Neurology", "Emergency", "Golden Hour"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Modern Hospital Facade & Campus",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
    description: "400-bed green campus situated in Panchasayar, Garia, Kolkata with ample patient parking and emergency drop-off."
  },
  {
    id: "gal-2",
    title: "Digital Flat-Panel Cath Lab",
    category: "Cath Lab",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
    description: "State-of-the-art Philips digital Cath Lab operating 24x7 for coronary angioplasty, pacemaker insertion, and neuro-interventions."
  },
  {
    id: "gal-3",
    title: "Advanced Modular Operation Theatre",
    category: "Operation Theatre",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
    description: "Laminar airflow clean room OT suites equipped with robotic navigation and micro-surgical systems."
  },
  {
    id: "gal-4",
    title: "High-Dependency Intensive Care (ICU)",
    category: "Critical Care",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
    description: "80-bed multi-disciplinary ICU with individual HEPA filtration, modern ventilators, and continuous invasive monitoring."
  },
  {
    id: "gal-5",
    title: "3T Silent MRI & 128-Slice CT Imaging",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
    description: "NABL certified diagnostic radiology offering high-resolution neuro, cardiac, and musculoskeletal scans."
  },
  {
    id: "gal-6",
    title: "Dialysis & Renal Care Unit",
    category: "Critical Care",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80",
    description: "25-station dialysis suite with double-stage RO water plant providing hemodialysis and online hemodiafiltration."
  },
  {
    id: "gal-7",
    title: "Executive Deluxe Inpatient Suites",
    category: "Wards",
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1000&q=80",
    description: "Spacious private air-conditioned rooms with attendant couch, smart TV, Wi-Fi, and personalized dietary service."
  },
  {
    id: "gal-8",
    title: "Level 3 Neonatal ICU (NICU)",
    category: "Critical Care",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=1000&q=80",
    description: "Warm and sterile neonatal environment equipped with Giraffe incubators and micro-resuscitation systems."
  }
];

export const HOSPITAL_FEATURES = [
  {
    icon: "Activity",
    title: "24x7 Emergency & Level 1 Trauma",
    description: "Rapid response medical emergency with dedicated ACLS ambulances, triage beds, and in-house emergency physicians round the clock."
  },
  {
    icon: "ShieldCheck",
    title: "NABH & NABL Accreditations",
    description: "Strict adherence to national patient safety protocols, automated laboratory quality checks, and sterile infection control benchmarks."
  },
  {
    icon: "HeartPulse",
    title: "Advanced Cardiac Cath Lab",
    description: "Round-the-clock primary PCI angioplasty with door-to-balloon time below 60 minutes, pacemaker implantations, and bypass surgeries."
  },
  {
    icon: "CreditCard",
    title: "100% Cashless Mediclaim & TPA",
    description: "Empaneled with over 30+ major TPAs, private insurance companies, and government healthcare schemes with fast-track authorization."
  },
  {
    icon: "Pill",
    title: "24-Hour In-House Pharmacy & Blood Bank",
    description: "Fully stocked 24x7 computerized pharmacy, component blood bank, and temperature-controlled biological medicine storage."
  },
  {
    icon: "GraduationCap",
    title: "Academic & DNB Medical Research",
    description: "NBE recognized post-graduate teaching institute fostering clinical research, DNB residency seats, and Peerless College of Nursing."
  }
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { 
    label: "Departments", 
    href: "/departments",
    children: [
      { label: "Cardiology & Cardiac Surgery", href: "/departments/cardiology-cardiac-surgery" },
      { label: "Orthopaedics & Joint Replacement", href: "/departments/orthopaedics-joint-replacement" },
      { label: "Gastroenterology & Hepatology", href: "/departments/gastroenterology-hepatology" },
      { label: "Neurology & Neurosurgery", href: "/departments/neurology-neurosurgery" },
      { label: "Oncology & Cancer Care", href: "/departments/oncology-cancer-care" },
      { label: "Nephrology & Dialysis", href: "/departments/nephrology-dialysis" },
      { label: "Critical Care (ICU / CCU)", href: "/departments/critical-care-icu" },
      { label: "Paediatrics & Neonatology", href: "/departments/paediatrics-neonatology" },
      { label: "View All Departments", href: "/departments" }
    ]
  },
  { label: "Doctors", href: "/doctors" },
  { label: "Health Packages", href: "/health-packages" },
  { label: "Academics & DNB", href: "/academics" },
  { label: "Cashless & TPA", href: "/payments" },
  { label: "Gallery", href: "/gallery" },
  { label: "Health Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" }
];
