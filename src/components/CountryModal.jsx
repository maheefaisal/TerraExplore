import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Users, MapPin, Globe, Landmark, Languages, Coins, ArrowLeft } from 'lucide-react';
import { fetchCountriesByCodes } from '../services/countriesApi';

const CountryModal = ({ country, onClose, onBorderClick }) => {
    const [borderCountries, setBorderCountries] = useState([]);
    const [loadingBorders, setLoadingBorders] = useState(false);

    useEffect(() => {
        if (country.borders && country.borders.length > 0) {
            setLoadingBorders(true);
            fetchCountriesByCodes(country.borders)
                .then(data => setBorderCountries(data))
                .finally(() => setLoadingBorders(false));
        } else {
            setBorderCountries([]);
        }
    }, [country]);

    // Prevent scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    const currencies = country.currencies
        ? Object.values(country.currencies).map(c => `${c.name || ''} (${c.symbol || ''})`.trim()).filter(Boolean).join(', ')
        : 'N/A';

    const languages = country.languages
        ? Object.values(country.languages).join(', ')
        : 'N/A';

    const nativeName = country.name.nativeName && Object.values(country.name.nativeName).length > 0
        ? Object.values(country.name.nativeName)[0].common
        : country.name.common;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative glass w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[32px] animate-fade-in shadow-2xl custom-scrollbar border-accent-primary/20">
                {/* Sticky Header */}
                <div className="sticky top-0 z-10 p-6 flex justify-between items-center glass backdrop-blur-xl border-b border-white/5">
                    <button
                        onClick={onClose}
                        className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors group"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Back to explores</span>
                    </button>

                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8 md:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Flag Section */}
                        <div className="space-y-6">
                            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-[16/10]">
                                <img
                                    src={country.flags.svg || country.flags.png}
                                    alt={`${country.name.common} flag`}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <a
                                href={country.maps.googleMaps}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                            >
                                <MapPin className="w-5 h-5 text-accent-secondary" />
                                <span className="font-semibold">View on Google Maps</span>
                                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                        </div>

                        {/* Info Section */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-black mb-2 gradient-text">
                                    {country.name.common}
                                </h2>
                                <p className="text-xl text-text-secondary font-medium italic">
                                    {nativeName}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-accent-primary/10 text-accent-primary"><Landmark className="w-4 h-4" /></div>
                                        <div>
                                            <p className="text-text-secondary">Capital</p>
                                            <p className="font-semibold text-base">{country.capital?.[0] || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400"><Globe className="w-4 h-4" /></div>
                                        <div>
                                            <p className="text-text-secondary">Region</p>
                                            <p className="font-semibold text-base">{country.region}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-green-500/10 text-green-400"><Users className="w-4 h-4" /></div>
                                        <div>
                                            <p className="text-text-secondary">Population</p>
                                            <p className="font-semibold text-base">{country.population.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400"><Languages className="w-4 h-4" /></div>
                                        <div>
                                            <p className="text-text-secondary">Languages</p>
                                            <p className="font-semibold text-base">{languages}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400"><Coins className="w-4 h-4" /></div>
                                        <div>
                                            <p className="text-text-secondary">Currencies</p>
                                            <p className="font-semibold text-base">{currencies}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400"><Globe2 className="w-4 h-4" /></div>
                                        <div>
                                            <p className="text-text-secondary">Subregion</p>
                                            <p className="font-semibold text-base">{country.subregion || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Borders */}
                            <div className="pt-6 border-t border-white/10">
                                <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    Border Countries
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {loadingBorders ? (
                                        <div className="shimmer-bg h-10 w-32 rounded-xl" />
                                    ) : borderCountries.length > 0 ? (
                                        borderCountries.map(border => (
                                            <button
                                                key={border.cca3}
                                                onClick={() => onBorderClick(border.cca3)}
                                                className="px-4 py-2 rounded-xl glass hover:border-accent-primary hover:text-accent-primary transition-all text-sm font-medium flex items-center gap-2"
                                            >
                                                <img src={border.flags.svg} alt="" className="w-5 h-3 object-cover rounded-sm" />
                                                {border.name.common}
                                            </button>
                                        ))
                                    ) : (
                                        <span className="text-text-secondary text-sm italic">None (Island nation)</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CountryModal;
