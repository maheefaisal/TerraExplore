import React from 'react';
import CountryCard from './CountryCard';

const CountryGrid = ({ countries, onCountryClick }) => {
    if (countries.length === 0) {
        return (
            <div className="container py-24 text-center animate-fade-in">
                <div className="text-6xl mb-6">🌍</div>
                <h3 className="text-2xl font-bold mb-2">No countries found</h3>
                <p className="text-text-secondary">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
        );
    }

    return (
        <div className="container pb-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {countries.map((country) => (
                    <CountryCard
                        key={country.cca3}
                        country={country}
                        onClick={onCountryClick}
                    />
                ))}
            </div>
        </div>
    );
};

export default CountryGrid;
