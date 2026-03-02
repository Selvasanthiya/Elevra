// export const mockUserData = {
//   name: 'Jane Doe',
//   email: 'jane.doe@elevra.com',
//   phone: '555-123-4567',
//   linkedin: 'linkedin.com/in/janedoe',
//   title: 'Senior Product Manager',
//   location: 'San Francisco, CA',
//   connections: 1247,
//   summary: 'A highly motivated Senior Product Manager with 8+ years of experience leading cross-functional teams.',
//   experience: [
//     { id: 1, company: 'InnovateTech', role: 'Senior Product Manager', years: '2020 - Present', description: 'Led product strategy for AI-driven consumer application, increasing user engagement by 40%' },
//     { id: 2, company: 'Future Corp', role: 'Product Analyst', years: '2016 - 2020', description: 'Conducted market analysis and built data models to forecast product performance.' },
//   ],
//   education: [
//     { id: 1, institution: 'Stanford University', degree: 'MBA, Business Administration', years: '2014 - 2016' },
//   ],
//   skills: "Product Strategy, Market Analysis, AI/ML, Agile, SQL, Figma"
// }

// export const staticAllJobs = [
//   { id: 1, title: 'Lead Full Stack Developer', company: 'Global Solutions', location: 'Remote', type: 'Full-time', description: 'React, Node.js, AWS' },
//   { id: 2, title: 'VP of Engineering', company: 'Elevra HQ', location: 'San Francisco, CA', type: 'Full-time', description: 'Leadership, Scaling, Strategy' },
//   { id: 3, title: 'Junior Data Analyst', company: 'Data Minds Inc.', location: 'New York, NY', type: 'Contract', description: 'SQL, Python, Visualization' },
// ]



// src/utils/mockData.js

export const initialMockUserData = {
    id: 1,
    name: "Arun Kumar", 
    title: "Senior Full-Stack Developer at Elevra Tech",
    location: "Coimbatore, India",
    connections: 567,
    summary: "Passionate Senior Developer specializing in React and Node.js. Focused on building scalable, performant web applications and mentoring junior talent.",
    resumeLink: "https://elevra.com/arun_kumar_resume.pdf", // New dynamic field
    
    // Education 
    education: [
      {
        id: 1,
        degree: "M.Tech in Computer Science",
        institution: "Indian Institute of Technology (IIT), Madras",
        years: "2018 - 2020",
      },
      {
        id: 2,
        degree: "B.E. in Information Technology",
        institution: "PSG College of Technology, Coimbatore",
        years: "2014 - 2018",
      },
    ],
  
    // Experience
    experience: [
      {
        id: 1,
        role: "Senior Developer",
        company: "Elevra Tech",
        years: "2022 - Present",
        description: "Leading frontend development using React + Vite and microservices architecture.",
      },
      {
        id: 2,
        role: "Software Engineer",
        company: "Innovate Solutions",
        years: "2020 - 2022",
        description: "Developed and maintained core backend APIs using Node.js.",
      },
    ],
  
    // Technical Skills 
    technicalSkills: "React, Node.js, TypeScript, PostgreSQL, AWS, Docker, Kubernetes, CI/CD",
  
    // Activity & Metrics 
    activity: {
      posts: [
        { id: 101, content: "Excited about the new framework update for React...", impressions: 500, likes: 45 },
        { id: 102, content: "Just published an article on TypeScript generics...", impressions: 820, likes: 120 },
      ],
      followers: 1250,
      images: 34, 
      totalImpressions: 1320, 
    },
};