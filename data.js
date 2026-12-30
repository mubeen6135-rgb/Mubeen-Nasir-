
// Sirf yahi file edit karein. Jo cheez nahi chahiye usay "" ya [] kar dein.
const portfolioData = {
  name: "Mubeen Nasir",
  roles: ["Graphic Designer", "Presentation Designer"],
  tagline: "I design graphics and presentations that make your message clear.",
  profileImage: "images/profile.jpg",
  about: "I’m Mubeen Nasir, a graphic and presentation designer based in Sheikhupura, Pakistan. I help businesses, students and creators present their ideas well, from logos and social media posts to complete slide decks. I focus on clean design and clear communication.",

  info: {
    City: "Sheikhupura, Pakistan",
    Email: "",       // mubeen6135@gmail.com
    Phone: "+92 321 4009753",
    Experience: "",  // misal: "5 years"
    Languages: ""    // misal: "Urdu, English"
  },

  services: [
    { title: "Graphic design", text: "Logos, social media posts, flyers and brand identity that keep your business looking consistent." },
    { title: "Presentation design", text: "Clean, professional slides for business, pitches, classes and reports." }
  ],

  // jo software aate hain woh bhi yahan likhein, misal: "Photoshop", "Canva", "PowerPoint"
  skills: ["Graphic Design", "Presentation Design"],

  // category se filter buttons khud bante hain
  // naya project add karne ke liye yeh line copy karein aur shuru se // hata dein:
  // { title: "Project ka naam", category: "Design", image: "images/project1.jpg", text: "Chhoti si detail.", link: "" },
  projects: [
  ],

  // misal: { title: "Degree ka naam", place: "College ya University", year: "2020 – 2024" },
  education: [
  ],

  // link mein certificate ki image ya PDF ka path dein
  // misal: { title: "Course ka naam", place: "Institute", year: "2024", link: "" },
  certificates: [
  ],

  links: {
    Facebook: "",
    Instagram: "",
    Fiverr: "",
    YouTube: "",
    WhatsApp: "https://wa.me/923214009753"
  }
};
