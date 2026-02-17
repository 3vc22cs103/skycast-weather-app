import React from 'react';
import { Cloud, Droplets, Wind, Sun, Thermometer, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    const { current, location } = data;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 mb-8 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Cloud size={200} />
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2 text-blue-400">
                        <MapPin size={18} />
                        <span className="font-medium">{location.name}, {location.country}</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-extrabold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        {current.temp_c}°C
                    </h1>
                    <p className="text-2xl text-gray-300 font-medium">
                        {current.condition.text}
                    </p>
                </div>

                <div className="flex flex-col items-center">
                    <img
                        src={current.condition.icon}
                        alt={current.condition.text}
                        className="w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                    <div className="card text-center min-w-[120px]">
                        <Droplets className="mx-auto mb-2 text-blue-400" />
                        <p className="text-gray-400 text-sm">Humidity</p>
                        <p className="text-xl font-bold">{current.humidity}%</p>
                    </div>
                    <div className="card text-center min-w-[120px]">
                        <Wind className="mx-auto mb-2 text-green-400" />
                        <p className="text-gray-400 text-sm">Wind Speed</p>
                        <p className="text-xl font-bold">{current.wind_kph} km/h</p>
                    </div>
                    <div className="card text-center min-w-[120px]">
                        <Sun className="mx-auto mb-2 text-yellow-400" />
                        <p className="text-gray-400 text-sm">UV Index</p>
                        <p className="text-xl font-bold">{current.uv}</p>
                    </div>
                    <div className="card text-center min-w-[120px]">
                        <Thermometer className="mx-auto mb-2 text-red-400" />
                        <p className="text-gray-400 text-sm">Feels Like</p>
                        <p className="text-xl font-bold">{current.feelslike_c}°C</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CurrentWeather;
