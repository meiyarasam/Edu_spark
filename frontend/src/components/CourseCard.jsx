import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
        >
            <div className="h-48 bg-gray-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold uppercase tracking-wide">
                        {course.level}
                    </span>
                    <span className="text-gray-500 text-sm">{course.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 flex-grow">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{course.description}</p>
                <Link
                    to={`/courses/${course.id}`}
                    className="w-full mt-auto block text-center bg-primary text-white py-2 rounded-lg font-semibold hover:bg-secondary transition-colors"
                >
                    View Details
                </Link>
            </div>
        </motion.div>
    );
};

export default CourseCard;
