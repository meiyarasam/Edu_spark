import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { courses } from '../data/courses';

const CourseDetails = () => {
    const { id } = useParams();


    // Handle case where course is not found (although unlikely with correct links)
    // Simplified logic: restart find with fallback if necessary or just use the find result.
    const course = courses.find((c) => c.id === parseInt(id));

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">Course not found</h2>
                    <Link to="/courses" className="text-primary hover:underline mt-4 block">Back to Courses</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Breadcrumb */}
                <div className="mb-8">
                    <Link to="/courses" className="text-gray-500 hover:text-primary transition-colors">
                        ← Back to Courses
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-8 md:p-12 text-white">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                            <div>
                                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wide">
                                    {course.level}
                                </span>
                                <h1 className="text-3xl md:text-5xl font-extrabold mt-4 mb-2">{course.title}</h1>
                                <p className="text-blue-100 text-lg">{course.duration} • Instructor: {course.instructor}</p>
                            </div>
                            <div className="mt-6 md:mt-0 flex flex-col items-center">
                                <div className="bg-white text-blue-800 font-bold rounded-full w-20 h-20 flex items-center justify-center text-2xl shadow-lg border-4 border-blue-200">
                                    {course.rating} ★
                                </div>
                                <span className="text-sm mt-2 font-medium bg-blue-800 px-2 py-1 rounded">Student Rating</span>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Main Info */}
                        <div className="lg:col-span-2 space-y-8">
                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Description</h2>
                                <p className="text-gray-600 text-lg leading-relaxed">
                                    {course.description}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h2>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {course.curriculum && course.curriculum.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <svg className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        {/* Sidebar CTA */}
                        <div className="lg:col-span-1">
                            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 sticky top-24">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Start?</h3>
                                <p className="text-gray-600 mb-6">Enroll now to secure your spot in the next cohort.</p>

                                <Link
                                    to="/enquiry"
                                    state={{ course: course.title }}
                                    className="block w-full text-center bg-primary text-white py-3 rounded-lg font-bold text-lg hover:bg-secondary transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
                                >
                                    Enquire Now
                                </Link>

                                <div className="mt-6 border-t border-blue-200 pt-6">
                                    <h4 className="font-semibold text-gray-800 mb-3">Course Features:</h4>
                                    <ul className="space-y-2 text-sm text-gray-600">
                                        <li className="flex items-center">✓ 24/7 Support</li>
                                        <li className="flex items-center">✓ Certificate of Completion</li>
                                        <li className="flex items-center">✓ Project-based Learning</li>
                                        <li className="flex items-center">✓ Career Guidance</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
