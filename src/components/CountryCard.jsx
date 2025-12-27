import React from 'react';
import { Users, MapPin, Globe2 } from 'lucide-react';

const CountryCard = ({ country, onClick }) => {
    return (
        <div
            onClick={() => onClick(country)}
            className="glass rounded-3xl overflow-hidden cursor-pointer glow-hover animate-fade-in group h-full flex flex-col"
        >
            {/* Flag Container */}
            <div className="aspect-[16/10] overflow-hidden relative">
                <img
                    src={country.flags.svg || country.flags.png}
                    alt={`${country.name.common} flag`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold mb-4 group-hover:gradient-text transition-all line-clamp-1">
                    {country.name.common}
                </h3>

                <div className="space-y-3 text-sm text-text-secondary flex-grow">
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent-primary" />
                        <span><span className="text-text-primary font-medium">Population:</span> {country.population.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent-secondary" />
                        <span><span className="text-text-primary font-medium">Capital:</span> {country.capital?.[0] || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Globe2 className="w-4 h-4 text-purple-400" />
                        <span><span className="text-text-primary font-medium">Region:</span> {country.region}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CountryCard;
