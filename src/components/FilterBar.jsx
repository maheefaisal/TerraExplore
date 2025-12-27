import React from 'react';
import { Search, Filter, X } from 'lucide-react';

const FilterBar = ({
    searchTerm,
    setSearchTerm,
    region,
    setRegion,
    sortBy,
    setSortBy
}) => {
    const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

    return (
        <div className="container mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Search */}
                <div className="lg:col-span-6 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search for a country..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full glass py-4 pl-12 pr-4 rounded-2xl text-text-primary focus:outline-none focus:border-accent-primary transition-all placeholder:text-text-secondary/50"
                    />
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Region Filter */}
                <div className="lg:col-span-3">
                    <div className="relative group">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            className="w-full glass py-4 pl-11 pr-4 rounded-2xl text-text-primary focus:outline-none focus:border-accent-primary transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Regions</option>
                            {regions.map(r => (
                                <option key={r} value={r}>{r}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Sort */}
                <div className="lg:col-span-3">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full glass py-4 px-6 rounded-2xl text-text-primary focus:outline-none focus:border-accent-primary transition-all appearance-none cursor-pointer"
                    >
                        <option value="name">Sort by Name</option>
                        <option value="population">Sort by Population</option>
                        <option value="area">Sort by Area</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
