import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center py-24 gap-6 animate-fade-in">
            <div className="relative w-16 h-16">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-accent-primary/20 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-t-accent-primary rounded-full animate-spin"></div>
            </div>
            <p className="text-text-secondary font-medium tracking-wide">Exploring the world...</p>
        </div>
    );
};

export default LoadingSpinner;
