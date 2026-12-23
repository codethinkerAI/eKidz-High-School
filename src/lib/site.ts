import { photos } from "@/lib/photos";

export const SCHOOL = {
  name: "eKIDZ High School",
  short: "eKIDZ",
  tagline: "Inspiring Young Minds, Building Bright Futures.",
  established: 2007,
  address: "Jahanuma Road, Opposite Engine Bowli, Falaknuma, Hyderabad, Telangana – 500053",
  phone: "+91 9063915055",
  phoneHref: "tel:+919063915055",
  email: "ekidztheschool@gmail.com",
  whatsapp: "https://wa.me/919063915055?text=" + encodeURIComponent("Assalamu Alaikum, I would like to enquire about admissions at eKIDZ High School."),
  instagram: "https://www.instagram.com/ekidzhighschool/",
  instagramHandle: "@ekidzhighschool",
  mapsQuery: "eKIDZ High School, Jahanuma Road, Falaknuma, Hyderabad 500053",
  blog: "https://ekidzhighschool.com/blog/",
} as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/academics", label: "Academics" },
  { to: "/programs", label: "Programs & Activities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/news", label: "News & Events" },
  { to: "/contact", label: "Contact" },
] as const;

export const PUBLIC_SITE_ORIGIN = "https://ekidz-bright-futures-academy.lovable.app";

export function schoolPageHead({ title, description, pathname }: { title: string; description: string; pathname: string }) {
  const pageUrl = new URL(pathname, PUBLIC_SITE_ORIGIN).toString();
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  };
}

export type NewsItem = {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  date?: string;
  tag: string;
};

// Every item links to a real post on the school's blog / Instagram.
export const NEWS: NewsItem[] = [
  {
    title: "Annual Sports Day 2026",
    excerpt: "Celebrating excellence, teamwork and the spirit of sportsmanship — drills, karate demonstrations, human pyramids and medal ceremonies.",
    image: photos.sportsRings,
    href: "https://ekidzhighschool.com/ekidz-high-school-annual-sports-2026/",
    tag: "Sports",
  },
  {
    title: "Robo Sci Expo 2026",
    excerpt: "Where young innovators turn ideas into reality — students showcased robotics, science models and experiments to parents and guests.",
    image: photos.expoChem,
    href: "https://ekidzhighschool.com/robo-sci-expo-2026/",
    tag: "STEM",
  },
  {
    title: "Student-Led Conferences",
    excerpt: "Building confidence, responsibility and future leaders as students present their own learning journeys to parents.",
    image: photos.slcModels,
    href: "https://ekidzhighschool.com/student-led-conferences/",
    tag: "Leadership",
  },
  {
    title: "From a Simple Observation to National Recognition",
    excerpt: "The inspiring journey of Shaik Sufiyan to the National Finals of the Science Champs National Championships 2025.",
    image: photos.scienceChamps,
    href: "https://ekidzhighschool.com/from-a-simple-observation-to-national-recognition-the-inspiring-journey-of-shaik-sufiyan/",
    tag: "Achievement",
  },
  {
    title: "National Education Day — Young Voices",
    excerpt: "Grade 6 and Grade 8 students confidently shared their thoughts on the importance of education in public-speaking presentations.",
    image: photos.slcWorkshop,
    href: "https://www.instagram.com/ekidzhighschool/",
    tag: "Public Speaking",
  },
  {
    title: "National Sports Day",
    excerpt: "A celebration of discipline, determination, teamwork and the spirit to never give up. Play. Perform. Persevere.",
    image: photos.sportsHumanPyramid,
    href: "https://www.instagram.com/reel/Dc5vNt0Pqxm/",
    date: "29 August 2026",
    tag: "Sports",
  },
  {
    title: "The Hifz Academy at eKIDZ",
    excerpt: "Memorisation of the Holy Qur'an alongside modern academics — excellence in both Deen and Dunya.",
    image: photos.hifzClass,
    href: "https://ekidzhighschool.com/the-hifz-academy-at-ekidz-high-school/",
    tag: "Hifz-e-Qur'an",
  },
  {
    title: "18 Years of Excellence in Education",
    excerpt: "The journey of eKIDZ High School — from four students in 2007 to a thriving learning community in Falaknuma.",
    image: photos.graduation2,
    href: "https://ekidzhighschool.com/18-years-of-excellence-in-education-the-journey-of-ekidz-high-school/",
    tag: "Our Story",
  },
];

export type GalleryCategory = "Classrooms" | "School Events" | "Sports" | "Science & Robotics" | "Cultural Activities" | "Student Activities";

export const GALLERY: { src: string; alt: string; cat: GalleryCategory; tall?: boolean }[] = [
  { src: photos.sportsRings, alt: "Ring drill formation at Annual Sports Day", cat: "Sports" },
  { src: photos.expoChem, alt: "Students demonstrating an acid–base neutralisation experiment", cat: "Science & Robotics" },
  { src: photos.hifzClass, alt: "Hifz Academy students reading together", cat: "Classrooms" },
  { src: photos.graduation1, alt: "Pre-primary graduation ceremony", cat: "School Events", tall: true },
  { src: photos.karate2, alt: "Karate demonstration by girls at Sports Day", cat: "Sports" },
  { src: photos.expoKg2, alt: "Young learners presenting their city model", cat: "Science & Robotics" },
  { src: photos.sportsPodium, alt: "Medal winners on the podium", cat: "School Events" },
  { src: photos.slcModels, alt: "Students presenting projects at Student-Led Conference", cat: "Student Activities" },
  { src: photos.sportsFormation, alt: "Opening formation at Sports Day", cat: "Cultural Activities" },
  { src: photos.expoSolar, alt: "Solar system model at the science exhibition", cat: "Science & Robotics" },
  { src: photos.graduation2, alt: "A young graduate receiving his certificate", cat: "School Events", tall: true },
  { src: photos.sportsHumanPyramid, alt: "Human pyramid performance", cat: "Sports" },
  { src: photos.expoGirls, alt: "Students explaining their science models", cat: "Science & Robotics" },
  { src: photos.slcWorkshop, alt: "Robo Sci Expo hands-on demonstration", cat: "Student Activities" },
  { src: photos.expoKg1, alt: "Pre-primary students with their exhibition projects", cat: "Classrooms" },
  { src: photos.sportsStage, alt: "Annual Sports Day prize distribution stage", cat: "Cultural Activities" },
  { src: photos.karate4, alt: "Strength demonstration in karate", cat: "Sports" },
  { src: photos.expoLab, alt: "Senior students at the science exhibition", cat: "Science & Robotics" },
  { src: photos.expoKg3, alt: "Healthy and unhealthy food project", cat: "Classrooms" },
  { src: photos.sportsMedalists, alt: "Medal-winning students", cat: "School Events" },
  { src: photos.expoHall, alt: "Visitors at the exhibition hall", cat: "Student Activities" },
  { src: photos.sportsPyramid, alt: "Gymnastics display at Sports Day", cat: "Cultural Activities" },
  { src: photos.scienceChamps, alt: "Science Champs National Championships 2025", cat: "Student Activities" },
  { src: photos.expoCity, alt: "Smart city model by a student", cat: "Science & Robotics" },
];
