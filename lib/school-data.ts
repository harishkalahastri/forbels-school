export interface FeeRow {
  className: string;
  tuitionFee: number;
  hostelFee: number | null;
}

export interface ActivityStep {
  step: string;
  title: string;
  description: string;
  time: string;
  icon: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  classes: string;
  description: string;
  details: string;
  baseFee: number;
  icon: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  category: 'past' | 'upcoming';
  status?: string;
}

export interface GalleryItem {
  src: string;
  category: 'all' | 'campus' | 'sports' | 'academics' | 'hostel' | 'cultural' | 'dining';
  title: string;
}

export const SCHOOL_IDENTITY = {
  fullName: "Frobels Residential High School",
  shortName: "Frobels High School",
  tagline: "Leaders of Tomorrow",
  board: "CBSE Affiliated",
  founded: "2002",
  founder: "Sri Katipalli Venkata Ramana Reddy",
  location: "K. P Raja Reddy Estate, Vadloor Road, Kamareddy, Telangana",
  googleMapsUrl: "https://maps.google.com/?q=Frobels+Residential+High-School+Kamareddy",
  phone1: "+91 9490023289",
  phone2: "+91 9912352048",
  email: "frobels.kamareddy2002@gmail.com",
  hours: "Mon–Sat 9:30 AM – 6:00 PM | Sunday Closed",
  youtubeUrl: "https://www.youtube.com/channel/UCICnqN2oKGnP8evgBrnQAJA",
  facebookUrl: "https://www.facebook.com/people/Frobels-Residential-High-School/100064120776288/",
  whatsappUrl: "https://wa.me/919490023289",
  logo: "/logo.png",
  images: {
    hero1: "https://www.frobelsschool.com/admin/imgs/WhatsApp%20Image%202025-05-19%20at%2012.16.37.jpeg",
    hero2: "https://www.frobelsschool.com/admin/imgs/play-ground-1.jpg",
    hero3: "https://www.frobelsschool.com/admin/imgs/BANNER.jpg",
    about: "https://www.frobelsschool.com/admin/imgs/about.jpg",
    about2: "https://www.frobelsschool.com/images/about-1.jpg",
  }
};

export const MISSION = "Play is the height expression of human development in childhood, for it alone is the free expression of what is in a child's soul.";

export const VISION = "To create global citizens and leaders of tomorrow, through traditional values of love, empathy, discipline, and respect.";

export const CHAIRMAN_MESSAGE = {
  name: "Sri Katipalli Venkata Ramana Reddy",
  title: "Chairman, Frobels High School",
  quote: "Frobels Residential High School founded in 2002 by Sri Venkata Ramana Reddy Garu to promote corporate level education for middle-class people. The main aim of this establishment is for inculcating on shaping children into the 'Leaders of tomorrow' and offering comprehensive education through a developmental approach. Only our School Environment Promotes ORDER, INDEPENDENCE, a love for learning, a connection to the world of Social responsibility."
};

export const FEES_STRUCTURE: FeeRow[] = [
  { className: "Nursery", tuitionFee: 21000, hostelFee: null },
  { className: "LKG", tuitionFee: 22000, hostelFee: null },
  { className: "UKG", tuitionFee: 23000, hostelFee: null },
  { className: "Class I", tuitionFee: 26000, hostelFee: 36000 },
  { className: "Class II", tuitionFee: 27000, hostelFee: 36000 },
  { className: "Class III", tuitionFee: 28000, hostelFee: 37000 },
  { className: "Class IV", tuitionFee: 29000, hostelFee: 37000 },
  { className: "Class V", tuitionFee: 30000, hostelFee: 38000 },
  { className: "Class VI", tuitionFee: 31000, hostelFee: 41000 },
  { className: "Class VII", tuitionFee: 33000, hostelFee: 41000 },
  { className: "Class VIII", tuitionFee: 34000, hostelFee: 42000 },
  { className: "Class IX", tuitionFee: 36000, hostelFee: 42000 },
  { className: "Class X", tuitionFee: 38000, hostelFee: 43000 }
];

export const OTHER_FEES = {
  registration: 2000,
  admission: 2000
};

export const SPORTS_OFFERED = [
  "Basketball", "Volleyball", "Cricket", "Badminton", "Kabaddi", "Kho Kho", "Yoga", "Karate"
];

export const ARTS_AND_ACTIVITIES = [
  "Dance", "Drawing", "Painting", "Singing", "Election (student council)", "Cultural Exchange Trips"
];

export const DAILY_TIMELINE: ActivityStep[] = [
  {
    step: "01",
    title: "Morning Assembly",
    description: "Start the day with prayers, warm-up exercises, news reviews, and motivational speeches.",
    time: "9:30 AM - 10:00 AM",
    icon: "sun"
  },
  {
    step: "02",
    title: "Smart Classrooms",
    description: "Interactive learning sessions across mathematics, general sciences, social sciences, and languages.",
    time: "10:00 AM - 1:00 PM",
    icon: "book-open"
  },
  {
    step: "03",
    title: "Science & Computer Labs",
    description: "Hands-on coding, robotics experiments, and biological/chemical labs observations.",
    time: "1:45 PM - 3:00 PM",
    icon: "flask"
  },
  {
    step: "04",
    title: "Sports & Games",
    description: "Active physical training including basketball, kabaddi, cricket, and specialized martial arts coaching.",
    time: "3:00 PM - 4:15 PM",
    icon: "trophy"
  },
  {
    step: "05",
    title: "Arts & Cultural Activities",
    description: "Developing calligraphy skills, dance training, singing classes, and public speaking preparations.",
    time: "4:15 PM - 5:15 PM",
    icon: "palette"
  },
  {
    step: "06",
    title: "Hostel & Dining",
    description: "Supervised evening study hours, wholesome dinner at the central dining hall, and relaxing hours at dormitories.",
    time: "5:15 PM - 6:00 PM / Night Boarding",
    icon: "home"
  }
];

export const ACADEMIC_PROGRAMS: ProgramItem[] = [
  {
    id: "pre-primary",
    title: "Pre-Primary Year",
    classes: "Nursery · LKG · UKG",
    description: "Joyful play-based learning focus.",
    details: "The Pre-Primary years follows a child-centered approach that promotes physical, emotional, and cognitive growth, encouraging active exploration and social skills.",
    baseFee: 21000,
    icon: "smile"
  },
  {
    id: "primary",
    title: "Primary Year",
    classes: "Class I – V",
    description: "Foundations of academic excellence.",
    details: "Providing robust literacy, basic numeracy, scientific inquiry, and interactive calligraphy training to build structural study habits.",
    baseFee: 26000,
    icon: "award"
  },
  {
    id: "middle-school",
    title: "Middle School",
    classes: "Class VI – VIII",
    description: "Expanding horizons and skill sets.",
    details: "Focusing on advanced analytical logic, computer science certifications, IIT-JEE foundation modules, and competitive Olympiad preps.",
    baseFee: 31000,
    icon: "book"
  },
  {
    id: "secondary",
    title: "Secondary School",
    classes: "Class IX – X",
    description: "Board excellence & future readiness.",
    details: "Rigorous CBSE board exam mock tests, intensive subject mastery, practical lab projects, and career counseling to prepare leaders of tomorrow.",
    baseFee: 36000,
    icon: "graduation-cap"
  }
];

export const EVENTS_DATA: SchoolEvent[] = [
  {
    id: "sports-meet-2025",
    title: "Sports Meet 2025",
    date: "01 March 2025",
    description: "Annual inter-house athletic meet celebrating teamwork, agility, and sportsmanship at our expansive sports ground.",
    image: SCHOOL_IDENTITY.images.hero2,
    category: "past"
  },
  {
    id: "annual-day-2025",
    title: "Annual Cultural Day 2025",
    date: "Coming Soon",
    description: "The grand showcase of student talent, drama, traditional dance performances, and achievement distributions.",
    image: SCHOOL_IDENTITY.images.hero3,
    category: "upcoming",
    status: "Coming Soon"
  },
  {
    id: "science-fair-2025",
    title: "Science & Robotics Fair",
    date: "Coming Soon",
    description: "Interactive projects, coding models, and science experiments showcased by our middle and secondary school students.",
    image: SCHOOL_IDENTITY.images.hero1,
    category: "upcoming",
    status: "Coming Soon"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  { src: "https://www.frobelsschool.com/admin/imgs/play-time.jpg", category: "sports", title: "Play Time Activities" },
  { src: "https://www.frobelsschool.com/admin/imgs/M-LAB-2.jpg", category: "academics", title: "Science Lab Experiments" },
  { src: "https://www.frobelsschool.com/admin/imgs/com.jpg", category: "academics", title: "Smart IT Laboratories" },
  { src: "https://www.frobelsschool.com/admin/imgs/ground.jpg", category: "sports", title: "Expansive Sports Grounds" },
  { src: "https://www.frobelsschool.com/admin/imgs/hostel.jpg", category: "hostel", title: "Boarding AC Dormitories" },
  { src: "https://www.frobelsschool.com/admin/imgs/dining.jpg", category: "dining", title: "Hygienic Dining Facilities" },
  { src: "https://www.frobelsschool.com/admin/imgs/labs.jpg", category: "academics", title: "Biology Class Showcase" },
  { src: "https://www.frobelsschool.com/admin/imgs/BANNER.jpg", category: "campus", title: "Campus Entrance Overview" }
];

export const MANDATORY_PUBLIC_DISCLOSURES = [
  { id: "1", title: "Affiliation Letter", filename: "1-Affiliation-Letter.pdf" },
  { id: "2", title: "Society Certificate", filename: "2-Society-Certificate.pdf" },
  { id: "3", title: "NOC Certificate", filename: "3-NOC.pdf" },
  { id: "4", title: "Recognition Certificate", filename: "4-Recognition-Certificate.pdf" },
  { id: "5", title: "Building Safety Certificate", filename: "5-Builiding-Safety-Certificate.pdf" },
  { id: "6", title: "Fire Safety Certificate", filename: "6-Fire-Safety-Certificate.pdf" },
  { id: "7", title: "Safe Drinking Water Certificate", filename: "7-Safe-Drinking-Water-Certificate.pdf" },
  { id: "8", title: "Fee Structure Details", filename: "8-Fee-Structure.pdf" },
  { id: "9", title: "Academic Calendar", filename: "Academic-Calendar.pdf" },
  { id: "10", title: "List of SMC Members", filename: "10-List-of-SMC.pdf" },
  { id: "11", title: "List of PTA Members", filename: "11-List-of-PTA.pdf" },
  { id: "12", title: "Staff Roster & Qualifications", filename: "12-Staff-List.pdf" },
  { id: "13", title: "Self Attestation Certificate", filename: "13-self-Cert.pdf" },
  { id: "14", title: "List of Prescribed Books", filename: "14-List-of-Books.pdf" },
  { id: "15", title: "Transfer Certificate (TC) Format", filename: "15-TC-Format.pdf" },
  { id: "16", title: "Result Class X 2024-25", filename: "Result-2024-25-10th-Class.pdf" },
  { id: "17", title: "CBSE Compliance Document", filename: "Mandatory-Public-Disclosure.pdf" }
];
