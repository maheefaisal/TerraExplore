import React from 'react';
import { Globe } from 'lucide-react';

const Header = () => {
    return (
        <header className="glass sticky top-0 z-50 py-4 mb-8">
            <div className="container flex justify-between items-center">
                <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <div className="p-2 rounded-xl bg-accent-gradient group-hover:scale-110 transition-transform">
                        <Globe className="text-white w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-bold gradient-text tracking-tight">
                        TerraExplore
                    </h1>
                </div>

                <div className="text-text-secondary text-sm font-medium hidden sm:block">
                    Discover the world, one country at a time
                </div>
            </div>
        </header>
    );
};

export default Header;
