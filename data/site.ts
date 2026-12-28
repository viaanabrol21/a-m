/**
 * All homepage content lives here. Edit this file to change text, numbers,
 * contact details, people or photos — components never hard-code content.
 *
 * Anything marked "CONFIRM" is a placeholder or came from public directories
 * and must be checked with the institute before the site goes live.
 */

export const site = {
  shortName: "AMIMT",
  name: "A & M Institute of Management & Technology",
  city: "Pathankot",
  established: 2008, // CONFIRM — directories list 2008 (AICTE) and 1990 (parent group)
  affiliation: "I.K. Gujral Punjab Technical University, Kapurthala", // CONFIRM
  affiliationShort: "IKGPTU",
  approval: "Approved by AICTE, New Delhi",
  // As printed on the institute's own job fair posters (2016, 2019, 2021).
  address: "Opp. Canada Palace, near Gems Cambridge International School, Jalandhar–Dalhousie Bypass Road, Pathankot, Punjab 145001",
  motto: "Foundation for life", // from the crest
  phones: ["+91 82880 18801", "+91 82880 18803"], // both appear on institute posters
  email: "director_amimt@yahoo.com", // CONFIRM — listed in public directories
  whatsapp: "918288018801", // CONFIRM
  session: "2026–27",
  officeHours: "Mon – Sat · 9:00 am – 4:30 pm", // CONFIRM
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=A%26M+Institute+of+Management+and+Technology+Pathankot",
  mapsEmbed:
    "https://www.google.com/maps?q=A%26M+Institute+of+Management+and+Technology+Pathankot&output=embed",
  social: { facebook: "#", instagram: "#", youtube: "#", linkedin: "#" }, // CONFIRM — add real profile links
};

export const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
export const whatsappLink = (msg = `Hello AMIMT, I'd like admission details for ${site.session}.`) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

/**
 * Photos. The demo uses Unsplash stock images; replace each `src` with the
 * institute's own photos (put files in /public/images and use
 * "/images/your-file.jpg"). Real campus photos make the strongest impression.
 */
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  hero: { src: u("photo-1541339907198-e08756dedf3f", 2000), alt: "AMIMT campus building" },
  aboutMain: { src: u("photo-1571260899304-425eee4c7efc", 900), alt: "Students in class" },
  aboutSmall: { src: u("photo-1522202176988-66273c2fd55f", 600), alt: "Students working together" },
  classroom: { src: u("photo-1524178232363-1fb2b075b655"), alt: "Lecture in progress" },
  library: { src: u("photo-1481627834876-b7833e8f5570"), alt: "Library shelves" },
  labs: { src: u("photo-1531482615713-2afd69097998"), alt: "Students in a computer lab" },
  sports: { src: u("photo-1517649763962-0c623066013b"), alt: "Students playing sports" },
  auditorium: { src: u("photo-1505373877841-8d25f7d46678"), alt: "Seminar in the auditorium" },
  hostel: { src: u("photo-1555854877-bab0e564b8d5"), alt: "Hostel room" },
  healthcare: { src: u("photo-1551076805-e1869033e561", 1400), alt: "Operation theatre training" },
};

/* ------------------------------------------------------------------ */
/* Navigation — homepage anchors for now; becomes real routes later.   */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string; desc?: string; icon?: string; badge?: string };
export type NavFeatured =
  | { kind: "image"; img: string; eyebrow: string; title: string; text: string; cta: string; href: string }
  | { kind: "notices" };
export type NavItem = {
  label: string;
  href: string;
  /** Section ids that mark this item as active while scrolling. */
  sections: string[];
  groups?: { title: string; links: NavLink[] }[];
  featured?: NavFeatured;
};

export const mainNav: NavItem[] = [
  {
    label: "About", href: "#about", sections: ["about", "vision", "leadership"],
    groups: [
      { title: "The institute", links: [
        { label: "About AMIMT", href: "#about", desc: "Our story since 2008", icon: "landmark" },
        { label: "Vision & Mission", href: "#vision", desc: "What we stand for", icon: "sparkle" },
        { label: "Approvals", href: "#about", desc: "AICTE approved · IKGPTU affiliated", icon: "shield" },
        { label: "In the News", href: "#press", desc: "AMIMT in the local press", icon: "file" },
      ]},
      { title: "Leadership", links: [
        { label: "Chairman's Message", href: "#leadership", desc: "Mr. Akshay Mahajan", icon: "quote" },
        { label: "Vice-Chairman's Message", href: "#leadership", desc: "Mr. Naman Mahajan", icon: "quote" },
        { label: "Director's Message", href: "#leadership", desc: "Dr. Sandeep Sharma", icon: "quote" },
      ]},
    ],
    featured: { kind: "image", img: "/images/gallery/campus-band.jpg", eyebrow: "Estd. 2008", title: "…Foundation for life", text: "Value-based education, rooted in Pathankot.", cta: "Our story", href: "#about" },
  },
  {
    label: "Academics", href: "#programmes", sections: ["programmes"],
    groups: [
      { title: "Departments", links: [
        { label: "Management", href: "#programmes", desc: "BBA · MBA", icon: "briefcase" },
        { label: "Computing & IT", href: "#programmes", desc: "BCA · MCA · B.Sc IT · M.Sc IT", icon: "laptop" },
        { label: "Commerce", href: "#programmes", desc: "B.Com (Hons) · M.Com", icon: "calculator" },
        { label: "Hospitality & Design", href: "#programmes", desc: "Hotel Mgmt · Fashion Tech", icon: "chef" },
        { label: "Allied Health", href: "#programmes", desc: "B.Sc Anaesthesia & OT", icon: "pulse", badge: "New" },
      ]},
      { title: "Academic info", links: [
        { label: "Academic Calendar", href: "#notices", icon: "calendar" },
        { label: "Exams & Results", href: "#notices", icon: "award" },
        { label: "Syllabus (IKGPTU)", href: "#notices", icon: "book" },
      ]},
    ],
    featured: { kind: "image", img: photos.healthcare.src, eyebrow: "New for 2026–27", title: "B.Sc Anaesthesia & OT", text: "Train for hospital operation theatres and critical care.", cta: "See programme", href: "#programmes" },
  },
  {
    label: "Admissions", href: "#admissions", sections: ["admissions"],
    groups: [
      { title: "Apply", links: [
        { label: "Admission Process", href: "#admissions", desc: "Four simple steps", icon: "check" },
        { label: "Enquire Online", href: "#enquiry", desc: "Reply on WhatsApp", icon: "chat" },
        { label: "Documents Checklist", href: "#admissions", desc: "What to bring", icon: "file" },
      ]},
      { title: "Fees & support", links: [
        { label: "Download Forms", href: "#notices", desc: "Admission form · prospectus", icon: "download" },
        { label: "Fee Structure", href: "#notices", icon: "calculator" },
        { label: "Scholarships", href: "#notices", desc: "Post-matric & more", icon: "award" },
      ]},
    ],
    featured: { kind: "image", img: "/images/gallery/freshers-party.jpg", eyebrow: "Session 2026–27", title: "Admissions are open", text: "Talk to a counsellor and secure your seat today.", cta: "Apply now", href: "#enquiry" },
  },
  {
    label: "Campus Life", href: "#campus", sections: ["campus", "quick-links", "gallery"],
    groups: [
      { title: "Facilities", links: [
        { label: "Library", href: "#campus", desc: "Books, journals, reading rooms", icon: "book" },
        { label: "Computer Labs", href: "#campus", desc: "Hands-on IT learning", icon: "monitor" },
        { label: "Hostels", href: "#campus", desc: "Separate for boys & girls", icon: "bed" },
        { label: "Transport", href: "#contact", desc: "Buses across the region", icon: "bus" },
      ]},
      { title: "Life at AMIMT", links: [
        { label: "Sports & Fitness", href: "#campus", icon: "trophy" },
        { label: "Auditorium & Events", href: "#campus", icon: "users" },
        { label: "Photo Gallery", href: "#gallery", icon: "expand" },
      ]},
    ],
    featured: { kind: "image", img: "/images/gallery/annual-function.jpg", eyebrow: "Gallery", title: "Life at AMIMT", text: "Fests, functions, sports and celebrations.", cta: "View gallery", href: "#gallery" },
  },
  {
    label: "Students", href: "#notices", sections: ["notices", "press"],
    groups: [
      { title: "Stay updated", links: [
        { label: "Notices & Circulars", href: "#notices", icon: "file" },
        { label: "Events", href: "#notices", icon: "calendar" },
        { label: "Downloads", href: "#notices", icon: "download" },
      ]},
      { title: "Student support", links: [
        { label: "Anti-Ragging Cell", href: "#quick-links", icon: "shield" },
        { label: "Grievance Redressal", href: "#contact", icon: "chat" },
        { label: "NAAC / IQAC", href: "#quick-links", icon: "landmark" },
        { label: "Alumni", href: "#quick-links", icon: "handshake" },
      ]},
    ],
    featured: { kind: "notices" },
  },
  { label: "Placements", href: "#placements", sections: ["placements"] },
  { label: "Contact", href: "#contact", sections: ["contact"] },
];

/* ------------------------------------------------------------------ */
/* Leadership                                                          */
/* ------------------------------------------------------------------ */

export type Leader = {
  id: string;
  role: string;
  name: string;
  credentials?: string;
  /** Path under /public. Without it a monogram placeholder is shown. */
  photo?: string;
  initials: string;
  pull: string;
  message: string[];
};

/**
 * Names, photos and messages are from the institute's current website
 * (amimt.org.in — chairman-message.php, vice-chairman-message.php,
 * director-message.php), lightly edited for length and typos.
 * Photos are cropped to 4:5; uncropped originals are in
 * /public/images/leaders/originals. The site also has a General Secretary page.
 */
export const leaders: Leader[] = [
  {
    id: "chairman",
    role: "Chairman",
    name: "Mr. Akshay Mahajan",
    credentials: "Chairman, A & M Institute",
    photo: "/images/leaders/chairman.jpg",
    initials: "AM",
    pull: "Education is not merely about acquiring knowledge — it is about developing the skills, character and vision to thrive in a rapidly changing world.",
    message: [
      "It is with great pleasure that I welcome you to A & M Institute of Management and Technology, Pathankot — an institution committed to nurturing talent, fostering innovation and building a strong foundation for future leaders.",
      "Since our inception in 2008, we have worked with a singular purpose: to provide a learning environment that is academically rigorous, ethically grounded and socially responsive. As Chairman, I assure you of our commitment to academic excellence, innovation and student success.",
    ],
  },
  {
    id: "vice-chairman",
    role: "Vice-Chairman",
    name: "Mr. Naman Mahajan",
    credentials: "Vice-Chairman, A & M Institute",
    photo: "/images/leaders/vice-chairman.jpg",
    initials: "NM",
    pull: "A&M Institute is not just a college but a family — where management, staff and students work together as one.",
    message: [
      "Competence in technology today ensures the survival of nations in a globally competitive world. There is so much progress around us that the world is an oyster for our Indian students.",
      "Our students are our assets, giving the institute its strength and character. Our Placement Cell facilitates campus recruitment of final-year students, and many prestigious national and multinational companies have visited the campus. I invite you to be part of this great institution while we prepare you for a global career.",
    ],
  },
  {
    id: "director",
    role: "Director",
    name: "Dr. Sandeep Sharma",
    credentials: "Ph.D. (Mathematics) · Director, AMIMT",
    photo: "/images/leaders/director.jpg",
    initials: "SS",
    pull: "Quality education, with a great deal of practical orientation, is of foremost significance.",
    message: [
      "In the new information age, scholarly intensity is fundamental to becoming a leader in one's life. Since its origin, the institute has grown not only in its infrastructure but also in its academics and laboratories.",
      "A well-balanced curriculum, taught by qualified, talented and experienced faculty, builds the abilities students need for the real world — and the confidence to become effective leaders in their organisations. We cordially invite you to join our academic community at A&M Institute of Management & Technology, Pathankot.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Programmes                                                          */
/* ------------------------------------------------------------------ */

export type Programme = {
  code: string;
  name: string;
  level: "UG" | "PG";
  years: number;
  seats?: number;
  blurb: string;
  eligibility: string;
  isNew?: boolean;
};

export type Stream = { id: string; label: string; icon: string; programmes: Programme[] };

export const streams: Stream[] = [
  {
    id: "management",
    label: "Management",
    icon: "briefcase",
    programmes: [
      { code: "BBA", name: "Bachelor of Business Administration", level: "UG", years: 3, seats: 60,
        blurb: "Marketing, finance and people skills, built through live projects and case work.",
        eligibility: "10+2 from a recognised board" },
      { code: "MBA", name: "Master of Business Administration", level: "PG", years: 2, seats: 60,
        blurb: "Specialise, lead teams and get industry-ready with internships and mentoring.",
        eligibility: "Graduation + CMAT / university test" },
    ],
  },
  {
    id: "computing",
    label: "Computing & IT",
    icon: "laptop",
    programmes: [
      { code: "BCA", name: "Bachelor of Computer Applications", level: "UG", years: 3, seats: 60,
        blurb: "Programming, web and databases, taught hands-on in modern computer labs.",
        eligibility: "10+2 with Mathematics / Computer Science" },
      { code: "MCA", name: "Master of Computer Applications", level: "PG", years: 2,
        blurb: "Advanced software development, cloud and data skills for tech careers.",
        eligibility: "BCA / B.Sc / relevant graduation" },
      { code: "B.Sc IT", name: "B.Sc Information Technology", level: "UG", years: 3,
        blurb: "Networks, systems and applications — with lateral entry available.",
        eligibility: "10+2 from a recognised board" },
      { code: "M.Sc IT", name: "M.Sc Information Technology", level: "PG", years: 2,
        blurb: "Deepen your IT expertise with research and project-led learning.",
        eligibility: "Relevant graduation" },
    ],
  },
  {
    id: "commerce",
    label: "Commerce",
    icon: "calculator",
    programmes: [
      { code: "B.Com (Hons)", name: "Bachelor of Commerce (Honours)", level: "UG", years: 3,
        blurb: "Accounting, taxation and business law with practical, tool-based training.",
        eligibility: "10+2 from a recognised board" },
      { code: "M.Com", name: "Master of Commerce", level: "PG", years: 2,
        blurb: "Advanced finance and accounting for careers in industry and academia.",
        eligibility: "B.Com or relevant graduation" },
    ],
  },
  {
    id: "hospitality",
    label: "Hospitality & Design",
    icon: "chef",
    programmes: [
      { code: "B.Sc HM", name: "B.Sc Hotel Management", level: "UG", years: 3,
        blurb: "Front office, food production and service — learned in real-world settings.",
        eligibility: "10+2 from a recognised board" },
      { code: "B.Sc FT", name: "B.Sc Fashion Technology", level: "UG", years: 3,
        blurb: "Design, textiles and garment technology for the fashion industry.",
        eligibility: "10+2 from a recognised board" },
    ],
  },
  {
    // CONFIRM — programme name, duration and seats with the institute / IKGPTU list.
    id: "health",
    label: "Allied Health",
    icon: "pulse",
    programmes: [
      { code: "B.Sc AOTT", name: "B.Sc Medical Technology (Anaesthesia & Operation Theatre)", level: "UG", years: 3, isNew: true,
        blurb: "Train for hospital operation theatres, anaesthesia support and critical care units.",
        eligibility: "10+2 with Physics, Chemistry & Biology" },
    ],
  },
];

/** Shown in the healthcare spotlight. CONFIRM with the institute. */
export const healthCareers = [
  { icon: "syringe", label: "Anaesthesia Technologist" },
  { icon: "pulse", label: "Operation Theatre Technologist" },
  { icon: "monitor", label: "Critical Care Assistant" },
  { icon: "scalpel", label: "Surgical Technologist" },
  { icon: "firstaid", label: "Emergency Medical Technician" },
];

export const stats = [
  { value: 2008, suffix: "", label: "Shaping careers since", plain: true }, // CONFIRM
  { value: streams.reduce((n, s) => n + s.programmes.length, 0), suffix: "", label: "UG & PG programmes" },
  { value: streams.length, suffix: "", label: "Academic departments" },
  { value: 11, suffix: "", label: "Job fairs organised (by 2021)" }, // from the 2021 "11th Job Mela" poster
];

/* ------------------------------------------------------------------ */
/* About, vision, mission                                              */
/* ------------------------------------------------------------------ */

export const about = {
  lead: "A & M Institute endeavours to impart value-based education to every student who walks through its gates.",
  body: [
    "Established in 2008 by distinguished citizens of Pathankot, the institute was founded with a commitment to bring quality management and technical education to the young people of the region.",
    "It is a place where culture, tradition and modernity blend to shape the personality of every student. Having grown steadily in status and strength, A & M is today one of the leading institutions of higher learning in the region.",
  ],
  highlights: [
    "Approved by AICTE, New Delhi",
    "Affiliated to IKGPTU, Kapurthala",
    "Training & Placement Cell",
    "Separate boys' & girls' hostels",
  ],
};

export const vision =
  "To be among the top management institutes in Punjab — a centre of excellence in learning and innovation, driven by social sensitivity and state-of-the-art technology.";

export const mission = [
  "Propagate knowledge to society to the best of our ability.",
  "Standardise and institutionalise the academic environment.",
  "Develop promising managers by nurturing their skills.",
  "Empower students with practical knowledge and human values.",
];

export const whyChoose = [
  { icon: "cap", title: "University-backed degrees", text: "AICTE approved programmes, affiliated to IKGPTU." },
  { icon: "users", title: "Mentors, not just teachers", text: "Small batches where every student is known by name." },
  { icon: "flask", title: "Learn by doing", text: "Labs, live projects, internships and industry visits." },
  { icon: "briefcase", title: "Placement support", text: "A dedicated cell for training, internships and jobs." },
  { icon: "shield", title: "Safe, caring campus", text: "Separate hostels, transport and an anti-ragging cell." },
  { icon: "leaf", title: "Close to home", text: "A complete campus experience, right here in Pathankot." },
];

/* ------------------------------------------------------------------ */
/* Notices, events, downloads — SAMPLE items, replace with real ones.  */
/* ------------------------------------------------------------------ */

export const notices = [
  { day: "05", month: "Jan", title: `Admissions open for session ${site.session}`, tag: "Admissions", isNew: true },
  { day: "28", month: "Dec", title: "Online registration form now available", tag: "Admissions", isNew: true },
  { day: "20", month: "Dec", title: "IKGPTU end-semester examination date sheet", tag: "Exams" },
  { day: "15", month: "Dec", title: "Last date for semester fee submission", tag: "Fees" },
  { day: "10", month: "Dec", title: "Post-matric scholarship applications open", tag: "Scholarship" },
];

export const events = [
  { day: "12", month: "Jan", title: "National Youth Day celebration", place: "Main Auditorium", time: "10:00 am" },
  { day: "26", month: "Jan", title: "Republic Day flag hoisting", place: "Campus Lawn", time: "9:00 am" },
  { day: "08", month: "Feb", title: "Industry expert talk — careers in healthcare", place: "Seminar Hall", time: "11:30 am" },
  { day: "21", month: "Feb", title: "Annual sports meet", place: "Sports Ground", time: "9:30 am" },
];

export const downloads = [
  { label: "Admission Form", meta: "PDF", href: "#" },
  { label: "Prospectus 2026–27", meta: "PDF", href: "#" },
  { label: "Fee Structure", meta: "PDF", href: "#" },
  { label: "Academic Calendar", meta: "PDF", href: "#" },
];

/* ------------------------------------------------------------------ */
/* Campus, quick links, admissions                                     */
/* ------------------------------------------------------------------ */

export const campusLife = [
  { key: "library", title: "Library", text: "8,000+ books, journals and quiet reading spaces." },
  { key: "labs", title: "Computer Labs", text: "Modern systems for hands-on IT learning." },
  { key: "auditorium", title: "Auditorium", text: "Seminars, fests and guest lectures all year." },
  { key: "sports", title: "Sports & Fitness", text: "Indoor and outdoor games plus a fitness centre." },
  { key: "hostel", title: "Hostels", text: "Separate, secure hostels for boys and girls." },
] as const;

export const quickLinks = [
  { icon: "users", label: "Our Society", href: "#about" },
  { icon: "monitor", label: "Computer Lab", href: "#campus" },
  { icon: "bed", label: "Hostel", href: "#campus" },
  { icon: "book", label: "Library", href: "#campus" },
  { icon: "bus", label: "Transport", href: "#contact" },
  { icon: "trophy", label: "Sports", href: "#campus" },
  { icon: "cap", label: "Our Faculty", href: "#leadership" },
  { icon: "award", label: "Scholarships", href: "#notices" },
  { icon: "landmark", label: "NAAC / IQAC", href: "#" },
  { icon: "shield", label: "Anti-Ragging", href: "#" },
  { icon: "chat", label: "Grievance Cell", href: "#contact" },
  { icon: "handshake", label: "Alumni", href: "#" },
];

/** Real photos from amimt.org.in. Replace / extend with newer event photos. */
export const gallery = [
  { src: "/images/gallery/campus-band.jpg", alt: "Ceremonial pipe band at the AMIMT entrance", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/gallery/freshers-party.jpg", alt: "Freshers' party", span: "" },
  { src: "/images/gallery/republic-day.jpg", alt: "Republic Day celebration", span: "" },
  { src: "/images/gallery/annual-function.jpg", alt: "Annual function", span: "" },
  { src: "/images/gallery/felicitation.jpg", alt: "Student felicitation", span: "" },
];

/** Press clippings from amimt.org.in (English summaries of the headlines). */
export const press = [
  { src: "/images/news/mba-result-excellent.jpg", title: "AMIMT's MBA results outstanding", paper: "Hindi daily", tag: "Results" },
  { src: "/images/news/mba-first-semester.jpg", title: "AMIMT students shine in MBA first semester", paper: "Prime Nation", tag: "Results" },
  { src: "/images/news/mega-job-fair.jpg", title: "A&M Group organises Mega Job Fair", paper: "English daily", tag: "Placements" },
  { src: "/images/news/sports-100m.jpg", title: "First place in the 100 m race at sports meet", paper: "Hindi daily", tag: "Sports" },
];

/**
 * Companies listed as participating on A&M Group job fair posters
 * (Niyojan 2016, Niyojan 2019, A&M Career Expo 2021). CONFIRM before launch.
 */
export const recruiters = [
  "ICICI Bank", "HDFC Bank", "LIC", "SBI Life", "HDFC Life", "Max Life Insurance", "Bajaj Allianz",
  "Bandhan Bank", "HDFC ERGO", "Shriram General Insurance", "PhonePe", "Justdial", "Reliance Jio",
  "HCL", "HP", "IndiaMART", "Coca-Cola", "PepsiCo", "Eureka Forbes", "Kansai Nerolac", "Kirloskar",
  "Honda", "Domino's", "VLCC", "Tata Sky", "ManpowerGroup",
];

export const jobFair = {
  name: "Niyojan — A&M Career Expo",
  editions: 11, // "11th Job Mela", April 2021
  note: "Open to all, no registration fee",
};

export const admissionSteps = [
  { title: "Enquire", text: "Call, WhatsApp or visit the campus to talk to our counsellors." },
  { title: "Apply", text: "Choose your programme and fill in the admission form." },
  { title: "Submit documents", text: "Mark sheets, photographs, ID proof and entrance scorecard (if any)." },
  { title: "Join AMIMT", text: "Confirm your seat and begin your journey with us." },
];

export const documents = [
  "10th & 12th mark sheets",
  "Graduation mark sheets (PG)",
  "4 passport-size photographs",
  "Aadhaar / ID proof",
  "Entrance scorecard (if applicable)",
  "Category certificate (if applicable)",
];
