import React, { useState, useEffect } from 'react';
import { Wifi, Volume2, BatteryCharging, ChevronDown } from 'lucide-react';

const TopBar = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    };

    return (
        <div className="h-7 w-full bg-black/80 text-white text-sm font-medium flex items-center justify-between px-4 z-50 fixed top-0 select-none shadow-md">
            {/* Left section: Activities */}
            <div className="flex items-center hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer transition-colors">
                <span>Activities</span>
            </div>

            {/* Center section: Clock */}
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer transition-colors">
                <span>{formatTime(currentTime)}</span>
            </div>

            {/* Right section: System Icons */}
            <div className="flex items-center space-x-3 hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer transition-colors">
                <Wifi size={16} />
                <Volume2 size={16} />
                <div className="flex items-center space-x-1">
                    <BatteryCharging size={16} />
                    <span className="text-xs">100%</span>
                </div>
                <ChevronDown size={14} className="ml-1 opacity-80" />
            </div>
        </div>
    );
};

export default TopBar;
