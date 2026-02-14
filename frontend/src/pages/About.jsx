import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-blue-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-extrabold text-gray-900"
                    >
                        About EduSpark Academy
                    </motion.h1>
                    <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
                        We are dedicated to bridging the gap between academic learning and industry requirements.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            To empower learners with the skills, knowledge, and confidence to succeed in the rapidly evolving digital world. We believe that quality education should be accessible, practical, and career-oriented.
                        </p>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
                        <p className="text-lg text-gray-600">
                            To be the leading global platform for skill development, recognized for our commitment to excellence, innovation, and student success.
                        </p>
                    </div>
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                            alt="About Us"
                            className="rounded-lg shadow-xl"
                        />
                    </div>
                </div>

                {/* Methodology */}
                <div className="mt-20">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Teaching Methodology</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6 bg-gray-50 rounded-lg">
                            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                            <h3 className="text-xl font-bold mb-2">Practical Learning</h3>
                            <p className="text-gray-600">Hands-on projects and real-world scenarios to build confidence.</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 rounded-lg">
                            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                            <h3 className="text-xl font-bold mb-2">Expert Mentorship</h3>
                            <p className="text-gray-600">Guidance from industry veterans who know what it takes to succeed.</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 rounded-lg">
                            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                            <h3 className="text-xl font-bold mb-2">Continuous Support</h3>
                            <p className="text-gray-600">24/7 access to resources and a supportive community of learners.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
