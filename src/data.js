// Single source of truth, taken from the resume.
export const profile = {
  name: "Bismark Gyimah",
  title: "Computer Science Student | Aspiring Software Developer",
  email: "bismarkgyimah92@gmail.com",
  phone: "0559487829",
  location: "Accra, Ghana",
};
export const nav = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" }, { id: "journey", label: "Journey" }, { id: "contact", label: "Contact" },
];
export const stats = [
  { value: "3", label: "Projects" }, { value: "2", label: "Roles held" }, { value: "4", label: "Courses completed" },
];
export const skills = [
  { group: "Web development", items: ["HTML", "CSS", "JavaScript", "React (learning)"] },
  { group: "Programming", items: ["Python", "JavaScript", "C++", "Bash"] },
  { group: "UI/UX", items: ["Interface planning", "Dashboard layout", "Navigation", "User-flow thinking"] },
  { group: "Tools & systems", items: ["VS Code", "Git", "GitHub", "Figcraft", "Lunacy", "MS Excel", "MS Access", "macOS", "Windows"] },
];
export const projects = [
  { name: "BisaJo", kind: "Multi-service digital platform concept", status: "Ongoing",
    text: "A simple platform concept that brings shopping, ride services, food delivery and property rentals together. I'm planning the user journeys and clear interface labels for saved items, bookings and ongoing activities, with a focus on clarity and ease of use." },
  { name: "Hostel Management System", kind: "Student dashboard", status: "Done",
    text: "A student dashboard for hostel services: room availability, balloting, payments, announcements and maintenance requests. I organised the sections and navigation so students find important information quickly, applying UI/UX principles to a clear, responsive layout." },
  { name: "Kente Pattern Generator", kind: "Personal project", status: null, text: null },
];
export const experience = [
  { role: "UI/UX Designer, Frontend Developer & System Analyst", org: "ANB Developers" },
  { role: "Software Engineer", org: "Akwasarps Creative House" },
];
export const education = {
  school: "Ghana Communication Technology University (GCTU)",
  degree: "Bachelor's degree in Computer Science",
  areas: "Programming, software engineering, object-oriented programming, databases, operating systems, computer networks and web development.",
};
export const learning = [
  { name: "Harvard CS50 Web Programming with Python and JavaScript", done: true },
  { name: "Excel for Data Analysis", done: true },
  { name: "Data Structures and Algorithms", done: true },
  { name: "Object-Oriented Programming and Analysis", done: true },
  { name: "React on Scrimba", done: false },
  { name: "Human-Computer Interaction", done: null },
];
export const interests = ["Software development", "Front-end development", "UI/UX design", "Data analysis", "Artificial intelligence"];
