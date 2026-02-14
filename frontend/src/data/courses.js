import fullStackImg from '../assets/courses/full-stack.png';
import dataScienceImg from '../assets/courses/data-science.png';
import digitalMarketingImg from '../assets/courses/digital-marketing.png';
import uiUxImg from '../assets/courses/ui-ux.png';
import appDevImg from '../assets/courses/app-dev.png';
import cybersecurityImg from '../assets/courses/cybersecurity.png';
import cloudImg from '../assets/courses/cloud-computing.png';
import blockchainImg from '../assets/courses/blockchain.png';
import gameDevImg from '../assets/courses/game-dev.png';
import devopsImg from '../assets/courses/devops.png';
import businessImg from '../assets/courses/business-analytics.png';
import pythonImg from '../assets/courses/python.png';

export const courses = [
    {
        id: 1,
        title: 'Full Stack Web Development',
        level: 'All Levels',
        duration: '6 Months',
        description: 'Master the MERN stack and build professional web applications from scratch. Learn React, Node.js, Express, and MongoDB.',
        curriculum: ['HTML, CSS, JS Fundamentals', 'React & State Management', 'Node.js & Express', 'MongoDB & Mongoose', 'Authentication & JWT', 'Deployment'],
        instructor: 'Alex Johnson',
        rating: 4.8,
        image: fullStackImg
    },
    {
        id: 2,
        title: 'Data Science & AI',
        level: 'Intermediate',
        duration: '8 Months',
        description: 'Dive into world of data, machine learning and artificial intelligence. Python, Pandas, Scikit-learn and TensorFlow.',
        curriculum: ['Python for Data Science', 'Data Analysis with Pandas', 'Machine Learning Algorithms', 'Deep Learning with TensorFlow', 'Natural Language Processing'],
        instructor: 'Dr. Sarah Lee',
        rating: 4.9,
        image: dataScienceImg
    },
    {
        id: 3,
        title: 'Digital Marketing Mastery',
        level: 'Beginner',
        duration: '3 Months',
        description: 'Learn SEO, SEM, and Social Media Marketing to grow any business. Master Google Analytics and content strategy.',
        curriculum: ['SEO Fundamentals', 'Social Media Marketing', 'Google Ads & Analytics', 'Content Strategy', 'Email Marketing'],
        instructor: 'Michael Chen',
        rating: 4.7,
        image: digitalMarketingImg
    },
    {
        id: 4,
        title: 'UI/UX Design Fundamentals',
        level: 'Beginner',
        duration: '3 Months',
        description: 'Learn the principles of user-centered design and create stunning interfaces using Figma and Adobe XD.',
        curriculum: ['Design Thinking', 'Wireframing & Prototyping', 'Figma Mastery', 'User Research', 'Usability Testing'],
        instructor: 'Emily Davis',
        rating: 4.8,
        image: uiUxImg
    },
    {
        id: 5,
        title: 'App Development with React Native',
        level: 'Intermediate',
        duration: '4 Months',
        description: 'Build cross-platform mobile apps for iOS and Android using React Native. One codebase for both platforms.',
        curriculum: ['React Native Basics', 'Navigation & Routing', 'Native Device Features', 'State Management', 'Publishing to App Stores'],
        instructor: 'David Wilson',
        rating: 4.6,
        image: appDevImg
    },
    {
        id: 6,
        title: 'Cybersecurity Essentials',
        level: 'Advanced',
        duration: '5 Months',
        description: 'Protect systems and networks from digital attacks and threats. Learn ethical hacking and network security.',
        curriculum: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Risk Management', 'Security Compliance'],
        instructor: 'James Anderson',
        rating: 4.9,
        image: cybersecurityImg
    },
    {
        id: 7,
        title: 'Cloud Computing with AWS',
        level: 'Intermediate',
        duration: '4 Months',
        description: 'Become an AWS Certified Solutions Architect. Master EC2, S3, RDS, Lambda and more cloud services.',
        curriculum: ['AWS Core Services', 'IAM & Security', 'Serverless Architecture', 'Database Management', 'Cost Optimization'],
        instructor: 'Robert Taylor',
        rating: 4.8,
        image: cloudImg
    },
    {
        id: 8,
        title: 'Blockchain Development',
        level: 'Advanced',
        duration: '6 Months',
        description: 'Learn to build decentralized applications (DApps) on Ethereum using Solidity and Web3.js.',
        curriculum: ['Blockchain Fundamentals', 'Smart Contracts (Solidity)', 'Web3 Integration', 'DeFi Concepts', 'NFT Development'],
        instructor: 'Sophia Martinez',
        rating: 4.7,
        image: blockchainImg
    },
    {
        id: 9,
        title: 'Game Development with Unity',
        level: 'Beginner',
        duration: '5 Months',
        description: 'Create 2D and 3D games using Unity and C#. Bring your game ideas to life.',
        curriculum: ['C# Programming', 'Unity Interface', '2D & 3D Physics', 'Animation & Sound', 'Game AI'],
        instructor: 'Chris Brown',
        rating: 4.8,
        image: gameDevImg
    },
    {
        id: 10,
        title: 'DevOps Engineering',
        level: 'Advanced',
        duration: '6 Months',
        description: 'Bridge the gap between development and operations. Master Docker, Kubernetes, Jenkins, and CI/CD pipelines.',
        curriculum: ['Docker & Containerization', 'Kubernetes Orchestration', 'CI/CD with Jenkins', 'Infrastructure as Code (Terraform)', 'Monitoring & Logging'],
        instructor: 'Daniel White',
        rating: 4.9,
        image: devopsImg
    },
    {
        id: 11,
        title: 'Business Analytics with Excel & PowerBI',
        level: 'Beginner',
        duration: '2 Months',
        description: 'Transform data into actionable insights using Advanced Excel and Microsoft Power BI.',
        curriculum: ['Advanced Excel Formulas', 'Power BI Dashboarding', 'Data Visualization', 'Business Intelligence', 'Data Modeling'],
        instructor: 'Jessica Hall',
        rating: 4.6,
        image: businessImg
    },
    {
        id: 12,
        title: 'Python Programming Bootcamp',
        level: 'Beginner',
        duration: '3 Months',
        description: 'From zero to hero in Python. Covers basics, scripts, automation, and introduction to web frameworks.',
        curriculum: ['Python Syntax', 'Data Structures', 'OOP in Python', 'File Handling', 'Web Scraping'],
        instructor: 'Kevin Lewis',
        rating: 4.8,
        image: pythonImg
    }
];
