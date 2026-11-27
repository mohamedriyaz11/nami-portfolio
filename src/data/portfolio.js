export const portfolio = {
  name: 'Nithya Sree S',
  roles: ['Full Stack Developer', 'MERN Stack Builder', 'Problem Solver'],
  tagline: 'I build full stack web apps for real-world problems.',
  summary: 'I’m a third-year IT student building full stack web applications with React, Node.js, Express and MongoDB. I built Campus Connect during a full stack development internship and developed a search-and-rescue planning tool using geospatial computing and probability modelling.',
  goal: 'Open to software developer roles and internships',
  email: '240320.it@rmkec.ac.in',
  phone: '+918220935688',
  location: 'Chennai, Tamil Nadu',
  linkedIn: 'https://linkedin.com/in/nithya-sree-s-a3325634b',
  github: 'https://github.com/Nithya-2728',
  resume: '/Nithya_Sree_Resume.docx',
  portrait: '/nithya-sree.webp',
  languages: ['English (fluent)', 'Tamil (native)'],
  interests: ['Athletics', 'Dance', 'Singing'],
  orbit: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Java', 'JavaScript'],
  skills: [
    { group: 'Languages', items: ['Java', 'JavaScript'] },
    { group: 'Frontend', items: ['HTML5', 'CSS', 'React'] },
    { group: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT authentication', 'bcrypt', 'Multer'] },
    { group: 'Database', items: ['MongoDB', 'Mongoose', 'MySQL'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'Visual Studio Code', 'Power BI'], learning: 'Power BI' },
  ],
  experience: [
    {
      role: 'Full Stack Development Intern',
      company: 'Plant Green Inertia Pvt. Ltd.',
      dates: 'Jun 2026',
      details: [
        'Delivered Campus Connect end to end, including the UI, backend APIs, database integration and testing.',
        'Debugged React components, Express routes and MongoDB operations, handled API errors and kept stored and displayed data consistent.',
      ],
    },
    {
      role: 'Application Development Intern',
      company: 'Codec Technologies Pvt. Ltd.',
      dates: 'May 2025 – Jun 2025',
      badge: 'AICTE-approved',
      details: [
        'Built and optimized frontend modules in HTML, CSS and JavaScript within a real-world SDLC environment.',
        'Worked with senior developers to debug and fix UI issues, reducing bug turnaround time.',
      ],
    },
  ],
  projects: [
    {
      id: 'campus',
      title: 'Campus Connect',
      subtitle: 'Smart College Communication Platform',
      date: 'Jun 2026',
      description: 'A full stack platform that brings academic notes, events, placement updates and announcements into one place.',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      modules: ['Academic notes', 'Events', 'Placements', 'Announcements'],
      details: [
        'Consolidated updates previously scattered across WhatsApp, email and notice boards.',
        'Built REST APIs with Express.js and Mongoose. Added JWT login, bcrypt password hashing, role-based access for students, faculty and admins, and Multer file uploads for notes.',
        'Designed the MongoDB data models and responsive React dashboard. Verified 12 test cases across Chrome, Edge and Brave.',
      ],
      demo: '',
      github: '',
    },
    {
      id: 'rescue',
      title: 'Search-and-Rescue Area Planner',
      subtitle: 'Decision support for missing aircraft',
      description: 'A decision-support tool that estimates and visualizes the most probable search area for missing aircraft.',
      tags: ['Geospatial computing', 'Probability modelling'],
      details: [
        'Replaced slow manual estimation with a visualization of the most probable search area.',
        'Modelled uncertainty in the last known position using wind drift, navigation error, terrain and fuel limits to produce a probability-weighted search zone for rescue teams.',
      ],
      demo: '',
      github: '',
    },
  ],
  education: { college: 'RMK Engineering College', degree: 'B.Tech, Information Technology', years: '2024–2028', cgpa: 8.24 },
  certifications: [
    { name: 'Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1', issuer: 'Oracle University', date: 'Feb 2026' },
    { name: 'Software Testing', issuer: 'NPTEL' },
  ],
}

const firstName = portfolio.name.split(' ')[0]
export const nameLines = [firstName, portfolio.name.slice(firstName.length).trim()].filter(Boolean)

export const navigation = [
  ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact'],
]
