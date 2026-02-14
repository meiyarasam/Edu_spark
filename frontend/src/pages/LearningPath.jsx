import Timeline from '../components/Timeline';

const LearningPath = () => {
    const roadmap = [
        {
            title: 'Foundation',
            level: 'Beginner',
            description: 'Start with the basics. Learn HTML, CSS, and basic JavaScript programming concepts. Understand how the web works.',
            icon: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png'
        },
        {
            title: 'Frontend Development',
            level: 'Intermediate',
            description: 'Master React, Tailwind CSS, and state management. Build responsive and interactive user interfaces.',
            icon: 'https://cdn-icons-png.flaticon.com/512/753/753244.png'
        },
        {
            title: 'Backend Development',
            level: 'Intermediate',
            description: 'Learn Node.js, Express, and Database management with MongoDB. Create robust REST APIs.',
            icon: 'https://cdn-icons-png.flaticon.com/512/2166/2166820.png'
        },
        {
            title: 'Full Stack Integration',
            level: 'Advanced',
            description: 'Connect frontend and backend. Handle authentication, deployment, and scalability.',
            icon: 'https://cdn-icons-png.flaticon.com/512/2083/2083213.png'
        },
        {
            title: 'Career Readiness',
            level: 'Expert',
            description: 'Build portfolio, prepare for interviews, and land your dream job under our mentorship.',
            icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135768.png'
        },
    ];

    return (
        <div className="bg-gray-100 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900">Your Learning Path</h1>
                    <p className="mt-4 text-xl text-gray-600">A step-by-step roadmap to becoming an industry-ready professional.</p>
                </div>
                <Timeline items={roadmap} />
            </div>
        </div>
    );
};

export default LearningPath;
