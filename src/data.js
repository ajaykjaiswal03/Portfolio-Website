const data = {
  sections: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ],
  hero: {
    name: 'Ajay Kumar Jaiswal',
    title: 'Aspiring Software Developer',
    subtitle: 'Recent graduate building modern web apps with React, Tailwind, and strong front-end practices.',
    imageUrl: '/profile.png',
    cta: 'Contact Me',
    resumeUrl: '/resume.txt',
    experience: 'Fresher',
    projects: '5+ projects',
    companies: 'Academic projects',
    certifications: '3+'
  },
  about: {
    intro: 'I am a Computer Science graduate focused on building clean, responsive, and user-friendly web applications. Through academic and personal projects, I have gained hands-on experience in React, JavaScript, and modern frontend development. I enjoy solving real problems with practical UI solutions and continuously improving my development skills.',
    experienceYears: 0,
    focus: ['Frontend Development', 'Responsive Web Design', 'UI Implementation', 'User Experience'],
    strengths: ['Problem Solving', 'Quick Learning', 'Team Collaboration', 'Attention to Detail'],
    technologies: ['React', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Git']
  },
  skills: [
    {
      category: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind']
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'REST APIs', 'Next.js']
    },
    {
      category: 'Database',
      items: ['MongoDB', 'MySQL', 'PostgreSQL']
    },
    {
      category: 'Tools / Others',
      items: ['Git', 'Docker', 'AWS', 'Figma', 'Linux']
    }
  ],
  projects: [
    {
      name: 'Smart Complaint Management System',
      description: 'A web app to register, assign, and resolve complaints with status tracking and role-based updates.',
      tools: ['React', 'Node.js', 'Tailwind CSS', 'MySQL'],
      github: 'https://github.com/ajaykjaiswal03/Smart-Complaint-Management-System',
      demo: '#'
    },
    {
      name: 'Expense Tracker System',
      description: 'Tracks daily expenses by category, shows spending trends, and helps users manage monthly budgets.',
      tools: ['React', 'Node.js', 'Tailwind CSS', 'MySQL'],
      github: 'https://github.com/ajaykjaiswal03/Expense-Tracker-System',
      demo: '#'
    },
    {
      name: 'Blogging Website',
      description: 'A clean blogging platform for creating, editing, and publishing posts with a responsive reader view.',
      tools: ['React', 'Node.js', 'Tailwind CSS', 'MongoDB'],
      github: 'https://github.com/ajaykjaiswal03/Bloging',
      demo: '#'
    }
  ],
  experience: [
    {
      company: 'Web Development Intern | Mind Manthan Software Solutions',
      role: 'Internship',
      duration: 'Oct 2025 - Apr 2026',
      responsibilities: [
        'Developed responsive web interfaces using modern frontend technologies, ensuring 100% cross-device compatibility.',
        'Optimized web performance and UI components, significantly reducing page load times and improving user experience.',
        'Managed full-cycle project execution, from architectural planning to final deployment, within a professional environment.',
        'Standardized technical workflows and coding practices, increasing code maintainability and overall development efficiency.'
      ]
    },
    {
      company: 'Cybersecurity Intern | CyberDojo',
      role: 'Internship',
      duration: 'Jun 2025 - Jul 2025',
      responsibilities: [
        'Conducted vulnerability assessments and penetration testing on web applications to identify and mitigate critical security risks.',
        'Monitored network traffic and enforced security protocols to protect sensitive data from unauthorized access.'
      ]
    }
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Centurion University of Technology and Management, Odisha',
      year: '2022 - 2026'
    },
    {
      degree: 'Intermediate (Class XII) - Science Stream',
      institution: 'High School Cum Inter College, Nautan',
      year: '2022'
    },
    {
      degree: 'Secondary School (Class X)',
      institution: 'High School Cum Inter College, Nautan',
      year: '2020'
    }
  ],
  certifications: [
    { title: 'Data Structures and Algorithms', issuer: 'GeeksforGeeks', year: '2025' },
    { title: 'Data Structures and Algorithms using C for Placements', issuer: 'CodeTantra', year: '2024' },
    { title: 'AI Webinar Participation Certificate', issuer: 'Centurion University', year: '2023' }
  ],
  contact: {
    message: "Let's build something great together. Reach out over email, LinkedIn, GitHub, or phone.",
    email: 'ajaysudark03@gmail.com',
    phone: '+91 9835970959',
    linkedin: 'https://www.linkedin.com/in/ajaykjaiswal03/',
    github: 'https://github.com/ajaykjaiswal03'
  }
}

export default data
