import React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div className="container py-24 flex flex-col items-center justify-center text-center animate-fade-in">
            <div className="p-4 rounded-3xl bg-red-500/10 mb-6">
                <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Something went wrong</h3>
            <p className="text-text-secondary max-w-md mx-auto mb-8">
                {message || "We couldn't load the countries data. Please check your connection and try again."}
            </p>
            <button
                onClick={onRetry}
                className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-accent-gradient font-bold hover:scale-105 transition-all shadow-lg shadow-accent-primary/20"
            >
                <RefreshCcw className="w-4 h-4" />
                Retry Exploration
            </button>
        </div>
    );
};

export default ErrorMessage;
