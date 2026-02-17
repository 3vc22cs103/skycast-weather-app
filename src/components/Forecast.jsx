import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const Forecast = ({ data }) => {
    if (!data || !data.forecast) return null;

    const forecastDays = data.forecast.forecastday;

    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                7-Day Forecast
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {forecastDays.map((day, index) => (
                    <motion.div
                        key={day.date}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="card flex flex-col items-center justify-between py-6 group hover:bg-white/10"
                    >
                        <p className="text-gray-400 font-medium uppercase text-xs tracking-wider">
                            {format(new Date(day.date), 'EEE')}
                        </p>
                        <p className="text-sm text-gray-400 mb-2">
                            {format(new Date(day.date), 'MMM d')}
                        </p>
                        <img
                            src={day.day.condition.icon}
                            alt={day.day.condition.text}
                            className="w-16 h-16 group-hover:scale-110 transition-transform"
                        />
                        <div className="text-center mt-2">
                            <p className="text-xl font-bold">{Math.round(day.day.maxtemp_c)}°</p>
                            <p className="text-gray-500 text-sm">{Math.round(day.day.mintemp_c)}°</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Forecast;
