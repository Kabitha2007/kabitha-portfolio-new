// Update your personal links, content and images here.
export const profile = {
  name: 'Kabitha',
  initials: 'K.',
  role: 'AI Builder · MERN Stack Developer',
  headline: 'Building intelligent solutions through code, creativity and innovation.',
  intro: "I'm an Information Technology student passionate about software development, artificial intelligence, and solving real-world problems. I enjoy building meaningful applications, exploring new technologies, and turning ideas into practical solutions.",
  email: 'kabithasujatha@gmail.com',
  github: 'https://github.com/Kabitha2007',
  linkedin: 'https://www.linkedin.com/in/kabitha',
  resume: '/Kabitha_P_Resume.docx',
  photo: '/images/kabitha-profile.jpeg'
};

export const skills = [
  { category: 'Languages', items: ['Java', 'Python', 'C', 'PHP', 'SQL'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs'] },
  { category: 'Database', items: ['MongoDB', 'PostgreSQL', 'SQL'] },
  { category: 'AI & Emerging Tech', items: ['LLMs', 'Prompt Engineering', 'OpenAI API', 'Machine Learning'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code'] }
];

export const projects = [
  {
    id: 'medisphere', number: '01', name: 'MediSphere', category: 'AI & Healthcare',
    description: 'An AI-powered hospital resource management platform designed to improve healthcare resource allocation and hospital accessibility.',
    details: 'MediSphere aims to connect people with nearby healthcare facilities while helping hospital teams understand and coordinate critical resources. The concept focuses on location-aware discovery, role-based access and data-informed resource allocation.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Machine Learning'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85',
    live: '', github: ''
  },
  {
    id: 'ergosaathi', number: '02', name: 'Ergosaathi', category: 'Innovation',
    description: 'An innovative technology-based solution focused on improving workplace ergonomics and encouraging healthier work habits.',
    details: 'Ergosaathi explores how technology can help people recognize ergonomic risks and make more informed choices about their workspace. Add your final problem statement, features and implementation details here.',
    stack: ['Research', 'UI/UX', 'AI Concepts', 'Prototyping'],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
    live: '', github: ''
  },
  {
    id: 'smart-farmer', number: '03', name: 'Smart Farmer AI', category: 'AI & Agriculture',
    description: 'An AI-powered agricultural assistant providing farmers with useful information through voice-based interaction and weather integration.',
    details: 'Smart Farmer AI is designed to make useful agricultural information easier to access. Its voice-based interaction and weather integration support a more accessible experience for farmers. Add your deployed endpoints and repository once they are ready.',
    stack: ['Python', 'Flask', 'OpenWeather API', 'Voice Interface'],
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85',
    live: '', github: ''
  }
];

export const gallery = [
  { id: 1, title: 'My Profile', category: 'My Profile', description: 'A portrait from my personal collection.', image: '/images/kabitha-profile.jpeg' },
  { id: 2, title: 'PI Event Recognition', category: 'Technical Events', description: 'Receiving recognition at a Department of Mathematics event at Sri Manakula Vinayagar Engineering College.', image: '/images/pi-day-award.webp' },
  { id: 3, title: 'DATASPHERE Participation Certificate', category: 'Certificates', description: 'Certificate of participation in the 24-hour DATASPHERE datathon at Sathyabama Institute of Science and Technology.', image: '/images/datathon-certificate.webp' },
  { id: 4, title: 'DATASPHERE — Second Runner-Up', category: 'Achievements', description: 'Celebrating our team’s Second Runner-Up achievement at the DATASPHERE 24-hour datathon.', image: '/images/datathon-team-award.webp' },
  { id: 5, title: 'Technical Event Team', category: 'Technical Events', description: 'Taking part in a technical event with fellow students.', image: '/images/technical-event-team.webp' },
  { id: 6, title: 'Smartathon 2.0 Certificate', category: 'Certificates', description: 'Certificate of appreciation for participation in Smartathon 2.0.', image: '/images/smartathon-certificate.webp' },
  { id: 7, title: 'Building at DATASPHERE', category: 'Hackathons', description: 'Collaborating with teammates and developing our solution during the 24-hour datathon.', image: '/images/datathon-project-work.webp' }
];

export const timeline = [
  { date: 'Leadership', title: 'Hardware Club President', text: 'Taking responsibility, coordinating activities and encouraging collaboration among members.' },
  { date: 'Hackathons', title: 'Collaborative Problem Solving', text: 'Working with teammates to understand real-world problems, shape ideas and build practical solutions.' },
  { date: 'Technical Events', title: 'Event Organization & Participation', text: 'Contributing to technical events through planning, communication and active participation.' },
  { date: 'Project Development', title: 'Building and Learning', text: 'Exploring AI and full-stack technologies while developing applications and strengthening engineering fundamentals.' }
];

export const achievements = [
  { icon: 'trophy', title: "Second Runner-Up — DATASPHERE '26", detail: 'Sathyabama Institute of Science and Technology' },
  { icon: 'medal', title: 'Hackathon Participation', detail: 'Turning ideas into prototypes through teamwork and rapid problem-solving.' },
  { icon: 'sparkles', title: 'Technical Events', detail: 'Active participation in technical competitions and learning communities.' },
  { icon: 'users', title: 'Leadership Activities', detail: 'Hardware Club President — coordination, ownership and collaboration.' }
];
