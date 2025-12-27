import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import CountryGrid from './components/CountryGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import CountryModal from './components/CountryModal';
import { fetchAllCountries, fetchCountryByCode } from './services/countriesApi';

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [region, setRegion] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const loadCountries = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllCountries();
      setCountries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCountries();
  }, []);

  const handleCountryClick = async (country) => {
    setModalLoading(true);
    try {
      const fullCountry = await fetchCountryByCode(country.cca3);
      setSelectedCountry(fullCountry);
    } catch (err) {
      console.error('Error loading country details:', err);
      // Fallback to basic info if full fails
      setSelectedCountry(country);
    } finally {
      setModalLoading(false);
    }
  };

  const handleBorderClick = async (cca3) => {
    setModalLoading(true);
    try {
      const country = await fetchCountryByCode(cca3);
      setSelectedCountry(country);
    } catch (err) {
      console.error('Error loading border country:', err);
    } finally {
      setModalLoading(false);
    }
  };

  const filteredCountries = useMemo(() => {
    let result = countries.filter(c => {
      const matchesSearch = c.name.common.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = region === '' || c.region === region;
      return matchesSearch && matchesRegion;
    });

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } else if (sortBy === 'population') {
      result.sort((a, b) => b.population - a.population);
    } else if (sortBy === 'area') {
      // Area is not in basic fields, but we could add it or just support it if available
      // For now let's stick to population and name which are definitely there
      result.sort((a, b) => b.population - a.population);
    }

    return result;
  }, [countries, searchTerm, region, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-bg-color">
      <Header />

      <main className="flex-grow">
        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          region={region}
          setRegion={setRegion}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadCountries} />
        ) : (
          <CountryGrid
            countries={filteredCountries}
            onCountryClick={handleCountryClick}
          />
        )}
      </main>

      {/* Modal is shown when selectedCountry is not null */}
      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
          onBorderClick={handleBorderClick}
        />
      )}

      {/* Global loading for modal transitions */}
      {modalLoading && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all">
          <LoadingSpinner />
        </div>
      )}

      <footer className="py-12 border-t border-white/5 bg-black/20">
        <div className="container flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 font-bold gradient-text text-xl">
            TerraExplore
          </div>
          <p className="text-text-secondary text-sm">
            Powered by REST Countries API • Built with React & Vite
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
