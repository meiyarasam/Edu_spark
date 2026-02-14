import { motion } from 'framer-motion';

const Timeline = ({ items }) => {
    return (
        <div className="relative container mx-auto px-6 flex flex-col space-y-8">
            <div className="absolute z-0 w-2 h-full bg-white shadow-md inset-0 left-17 md:mx-auto md:right-0 md:left-0"></div>
            {items.map((item, index) => (
                <div key={index} className="relative z-10">
                    <motion.img
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        src={item.icon}
                        alt={item.title}
                        className="timeline-img bg-white border-4 border-primary w-24 h-24 rounded-full shadow-xl absolute left-0 md:mx-auto md:left-0 md:right-0"
                    />
                    <motion.div
                        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={`timeline-container bg-white p-6 rounded-lg shadow-lg w-full md:w-5/12 ml-auto ${index % 2 === 0 ? 'md:mr-auto md:ml-0' : 'md:ml-auto'
                            }`}
                    >
                        <span className="font-bold text-gray-500 text-sm tracking-wide">{item.level}</span>
                        <h2 className="text-2xl font-bold pt-1">{item.title}</h2>
                        <p className="pt-3 text-gray-600">{item.description}</p>
                    </motion.div>
                </div>
            ))}
        </div>
    );
};

export default Timeline;
