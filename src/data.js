export const profile = {
  name: 'Onkar Dale',
  role: 'Java Full Stack Developer',
  tagline: 'Building scalable backend systems & AI-powered applications.',
  location: 'Pune, Maharashtra, India',
  email: 'onkardale45@gmail.com',
  phone: '+91 8767698588',
  github: 'https://github.com/Onkardale',
  linkedin: 'https://www.linkedin.com/in/onkar-dale-586356342/',
  resume: '/resume.pdf',
}

export const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Building blocks for application logic',
    skills: ['Java', 'JavaScript (ES6+)', 'Python', 'C'],
  },
  {
    title: 'Backend Development',
    description: 'APIs, services and application architecture',
    skills: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Maven', 'JWT Authentication'],
  },
  {
    title: 'Frontend Development',
    description: 'Responsive and interactive user interfaces',
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    description: 'Relational and document data storage',
    skills: ['MySQL', 'MongoDB', 'SQL', 'PostgreSQL', 'H2'],
  },
  {
    title: 'AI & Generative AI',
    description: 'Integrating language models into applications',
    skills: ['Spring AI', 'LangChain4j', 'LangChain', 'Ollama', 'RAG', 'Prompt Engineering', 'Tool Calling'],
  },
  {
    title: 'Developer Tools',
    description: 'Development, testing and delivery workflow',
    skills: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman', 'Swagger / OpenAPI', 'Docker', 'Render', 'Netlify'],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Stock Market Analysis System',
    type: 'Full Stack · AI Integration',
    description: 'A full-stack stock market analysis application with a React dashboard, Spring Boot REST APIs, authentication, stock data management and AI-assisted insights.',
    stack: ['Java', 'Spring Boot', 'Spring AI', 'React.js', 'MySQL', 'JPA', 'Hibernate'],
    github: 'https://github.com/Onkardale/deploy-stockMarket',
    live: 'https://stock-market-analysissss.netlify.app/',
    featured: true,
    status: 'Live demo',
  },
  {
    number: '02',
    title: 'AI Agent with LangChain4j',
    type: 'Generative AI · Java',
    description: 'A Java-based conversational AI agent using LangChain4j and Mistral AI, with tool calling through Java methods, conversation memory and Spring Boot REST APIs.',
    stack: ['Java', 'Spring Boot', 'LangChain4j', 'Mistral AI', 'Tool Calling', 'Memory'],
    github: 'https://github.com/Onkardale/Agent',
    live: '',
    featured: true,
    status: 'Source code',
  },
  {
    number: '03',
    title: 'Smart Electronic Store',
    type: 'E-Commerce · Full Stack',
    description: 'An e-commerce application for electronic products with registration and login, product catalogue and management APIs, responsive React components and AI-assisted product recommendations.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Spring Data JPA', 'Hibernate', 'Bootstrap'],
    github: 'https://github.com/Onkardale',
    live: '',
    featured: false,
    status: 'More on GitHub',
  },
  {
    number: '04',
    title: 'ShetiBazar',
    type: 'Agriculture Marketplace · In Progress',
    description: 'An agriculture marketplace backend concept connecting buyers and sellers, with product listings, user authentication, email OTP verification and an admin-assisted request workflow.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'JPA', 'REST APIs'],
    github: 'https://github.com/Onkardale',
    live: '',
    featured: false,
    status: 'In progress',
  },
]

export const education = [
  { degree: 'M.Sc. Computer Science', institution: 'DYU.DPU ACS College, Pune University', year: '2025 – 2027', note: 'Currently pursuing' },
  { degree: 'B.Sc. Computer Science', institution: 'LRPD ACS College', year: '2022 – 2025', note: 'Completed' },
  { degree: 'H.S.C.', institution: 'Mahatma Gandhi College, Loni', year: '2022', note: 'Completed' },
  { degree: 'S.S.C.', institution: 'New High School, Kolhar', year: '2020', note: 'Completed' },
]

export const training = [
  'Java Full Stack Development Training',
  'Java Programming & Object-Oriented Programming',
  'Spring Boot & REST API Development',
  'Generative AI & Prompt Engineering',
]
