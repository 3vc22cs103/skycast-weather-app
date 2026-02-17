import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, History, TrendingUp } from 'lucide-react';
import { getHistory } from '../api/weather';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const HistoryView = ({ location }) => {
    const [date, setDate] = useState('');
    const [historyData, setHistoryData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchHistory = async () => {
        if (!date || !location) return;
        setLoading(true);
        setError(null);
        try {
            const data = await getHistory(location.name, date);
            setHistoryData(data);
        } catch (err) {
            setError('Could not fetch history for this date. History data is available from Jan 1st, 2010 onwards.');
        } finally {
            setLoading(false);
        }
    };

    const chartData = historyData?.forecast?.forecastday[0]?.hour?.map(h => ({
        time: h.time.split(' ')[1],
        temp: h.temp_c
    })) || [];

    return (
        <div className="glass p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <History className="text-purple-400" />
                Weather History
            </h2>

            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-grow">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="date"
                        className="input-glass pl-12"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        max={new Date().toISOString().split('T')[0]}
                    />
                </div>
                <button
                    onClick={fetchHistory}
                    disabled={loading || !date}
                    className="btn-primary flex items-center justify-center gap-2 min-w-[150px]"
                >
                    {loading ? 'Searching...' : <><Search size={18} /> Get History</>}
                </button>
            </div>

            {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-4 rounded-xl mb-6">
                    {error}
                </div>
            )}

            {historyData && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                >
                    <div className="card bg-purple-500/10">
                        <h3 className="text-xl font-bold mb-6">Weather on {date} at {location.name}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                            <div className="flex flex-row justify-center items-center gap-6">
                                <img src={historyData.forecast.forecastday[0].day.condition.icon} className="w-24 h-24" />
                                <div className="text-5xl font-extrabold">{historyData.forecast.forecastday[0].day.avgtemp_c}°C</div>
                            </div>
                            <div className="text-center font-medium text-lg text-gray-300">
                                {historyData.forecast.forecastday[0].day.condition.text}
                            </div>
                            <div className="flex justify-around text-gray-400">
                                <div className="text-center"><p className="text-xs">Max</p><p className="font-bold text-white">{historyData.forecast.forecastday[0].day.maxtemp_c}°</p></div>
                                <div className="text-center"><p className="text-xs">Min</p><p className="font-bold text-white">{historyData.forecast.forecastday[0].day.mintemp_c}°</p></div>
                                <div className="text-center"><p className="text-xs">Rain</p><p className="font-bold text-white">{historyData.forecast.forecastday[0].day.totalprecip_mm}mm</p></div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 card">
                            <h4 className="font-bold mb-6 flex items-center gap-2">
                                <TrendingUp size={18} className="text-blue-400" />
                                Hourly Temperature Trend
                            </h4>
                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                                        <XAxis dataKey="time" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} unit="°" />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1a202c', border: 'none', borderRadius: '8px', color: '#fff' }}
                                            itemStyle={{ color: '#8884d8' }}
                                        />
                                        <Area type="monotone" dataKey="temp" stroke="#8884d8" fillOpacity={1} fill="url(#colorTemp)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="card flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">Astro Details</p>
                                    <p className="text-sm text-gray-300">Sunrise: {historyData.forecast.forecastday[0].astro.sunrise}</p>
                                    <p className="text-sm text-gray-300">Sunset: {historyData.forecast.forecastday[0].astro.sunset}</p>
                                </div>
                            </div>
                            <div className="card flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">Max Wind</p>
                                    <p className="text-xl font-bold">{historyData.forecast.forecastday[0].day.maxwind_kph} km/h</p>
                                </div>
                            </div>
                            <div className="card flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">Avg Humidity</p>
                                    <p className="text-xl font-bold">{historyData.forecast.forecastday[0].day.avghumidity}%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {!historyData && !loading && !error && (
                <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-800 rounded-2xl">
                    Enter a date and pick a location to see historical weather.
                </div>
            )}
        </div>
    );
};

export default HistoryView;
