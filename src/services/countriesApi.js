const BASE_URL = 'https://restcountries.com/v3.1';

export const fetchAllCountries = async () => {
  try {
    const response = await fetch(`${BASE_URL}/all?fields=name,flags,capital,region,population,cca3`);
    if (!response.ok) throw new Error('Failed to fetch countries');
    const data = await response.ok ? await response.json() : [];
    return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
};

export const fetchCountryByCode = async (code) => {
  try {
    const response = await fetch(`${BASE_URL}/alpha/${code}`);
    if (!response.ok) throw new Error('Failed to fetch country details');
    const data = await response.json();
    return data[0];
  } catch (error) {
    console.error(`Error fetching country ${code}:`, error);
    throw error;
  }
};

export const fetchCountriesByCodes = async (codes) => {
  if (!codes || codes.length === 0) return [];
  try {
    const response = await fetch(`${BASE_URL}/alpha?codes=${codes.join(',')}&fields=name,flags,cca3`);
    if (!response.ok) throw new Error('Failed to fetch border countries');
    return await response.json();
  } catch (error) {
    console.error('Error fetching countries by codes:', error);
    return [];
  }
};
