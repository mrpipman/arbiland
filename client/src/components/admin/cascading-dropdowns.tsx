import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface Continent {
  id: number;
  name: string;
  code: string;
}

interface Country {
  id: number;
  name: string;
  code: string;
  continentId: number;
}

interface City {
  id: number;
  name: string;
  countryId: number;
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface Discipline {
  id: number;
  name: string;
  categoryId: number;
}

interface MarketType {
  id: number;
  name: string;
  code: string;
  disciplineId: number;
  description?: string;
}

interface GeographicFiltersProps {
  onSelectionChange: (selection: {
    continentId?: number;
    countryId?: number;
    cityId?: number;
  }) => void;
  selectedValues?: {
    continentId?: number;
    countryId?: number;
    cityId?: number;
  };
}

interface SportFiltersProps {
  onSelectionChange: (selection: {
    categoryId?: number;
    disciplineId?: number;
    marketTypeId?: number;
  }) => void;
  selectedValues?: {
    categoryId?: number;
    disciplineId?: number;
    marketTypeId?: number;
  };
}

export function GeographicFilters({ onSelectionChange, selectedValues }: GeographicFiltersProps) {
  const [selectedContinent, setSelectedContinent] = useState<number | undefined>(selectedValues?.continentId);
  const [selectedCountry, setSelectedCountry] = useState<number | undefined>(selectedValues?.countryId);
  const [selectedCity, setSelectedCity] = useState<number | undefined>(selectedValues?.cityId);

  // Fetch continents
  const { data: continentsData } = useQuery({
    queryKey: ['/api/continents'],
    queryFn: () => fetch('/api/continents').then(res => res.json()),
  });

  // Fetch countries based on selected continent
  const { data: countriesData } = useQuery({
    queryKey: ['/api/countries', selectedContinent],
    queryFn: () => {
      const url = selectedContinent 
        ? `/api/countries?continentId=${selectedContinent}`
        : '/api/countries';
      return fetch(url).then(res => res.json());
    },
    enabled: !!selectedContinent,
  });

  // Fetch cities based on selected country
  const { data: citiesData } = useQuery({
    queryKey: ['/api/cities', selectedCountry],
    queryFn: () => {
      const url = selectedCountry 
        ? `/api/cities?countryId=${selectedCountry}`
        : '/api/cities';
      return fetch(url).then(res => res.json());
    },
    enabled: !!selectedCountry,
  });

  const continents: Continent[] = continentsData?.continents || [];
  const countries: Country[] = countriesData?.countries || [];
  const cities: City[] = citiesData?.cities || [];

  const handleContinentChange = (value: string) => {
    const continentId = (value && value !== "all") ? parseInt(value) : undefined;
    setSelectedContinent(continentId);
    setSelectedCountry(undefined);
    setSelectedCity(undefined);
    onSelectionChange({ continentId });
  };

  const handleCountryChange = (value: string) => {
    const countryId = (value && value !== "all") ? parseInt(value) : undefined;
    setSelectedCountry(countryId);
    setSelectedCity(undefined);
    onSelectionChange({ 
      continentId: selectedContinent, 
      countryId 
    });
  };

  const handleCityChange = (value: string) => {
    const cityId = (value && value !== "all") ? parseInt(value) : undefined;
    setSelectedCity(cityId);
    onSelectionChange({ 
      continentId: selectedContinent, 
      countryId: selectedCountry, 
      cityId 
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="continent">Continent</Label>
          <Select value={selectedContinent?.toString() || ""} onValueChange={handleContinentChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select continent..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Continents</SelectItem>
              {continents.map((continent) => (
                <SelectItem key={continent.id} value={continent.id.toString()}>
                  {continent.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Select 
            value={selectedCountry?.toString() || ""} 
            onValueChange={handleCountryChange}
            disabled={!selectedContinent}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select country..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {countries.map((country) => (
                <SelectItem key={country.id} value={country.id.toString()}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Select 
            value={selectedCity?.toString() || ""} 
            onValueChange={handleCityChange}
            disabled={!selectedCountry}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select city..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id.toString()}>
                  {city.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

export function SportFilters({ onSelectionChange, selectedValues }: SportFiltersProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(selectedValues?.categoryId);
  const [selectedDiscipline, setSelectedDiscipline] = useState<number | undefined>(selectedValues?.disciplineId);
  const [selectedMarketType, setSelectedMarketType] = useState<number | undefined>(selectedValues?.marketTypeId);

  // Fetch categories
  const { data: categoriesData } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: () => fetch('/api/categories').then(res => res.json()),
  });

  // Fetch disciplines based on selected category
  const { data: disciplinesData } = useQuery({
    queryKey: ['/api/disciplines', selectedCategory],
    queryFn: () => {
      const url = selectedCategory 
        ? `/api/disciplines?categoryId=${selectedCategory}`
        : '/api/disciplines';
      return fetch(url).then(res => res.json());
    },
    enabled: !!selectedCategory,
  });

  // Fetch market types based on selected discipline
  const { data: marketTypesData } = useQuery({
    queryKey: ['/api/market-types', selectedDiscipline],
    queryFn: () => {
      const url = selectedDiscipline 
        ? `/api/market-types?disciplineId=${selectedDiscipline}`
        : '/api/market-types';
      return fetch(url).then(res => res.json());
    },
    enabled: !!selectedDiscipline,
  });

  const categories: Category[] = categoriesData?.categories || [];
  const disciplines: Discipline[] = disciplinesData?.disciplines || [];
  const marketTypes: MarketType[] = marketTypesData?.marketTypes || [];

  const handleCategoryChange = (value: string) => {
    const categoryId = (value && value !== "all") ? parseInt(value) : undefined;
    setSelectedCategory(categoryId);
    setSelectedDiscipline(undefined);
    setSelectedMarketType(undefined);
    onSelectionChange({ categoryId });
  };

  const handleDisciplineChange = (value: string) => {
    const disciplineId = (value && value !== "all") ? parseInt(value) : undefined;
    setSelectedDiscipline(disciplineId);
    setSelectedMarketType(undefined);
    onSelectionChange({ 
      categoryId: selectedCategory, 
      disciplineId 
    });
  };

  const handleMarketTypeChange = (value: string) => {
    const marketTypeId = (value && value !== "all") ? parseInt(value) : undefined;
    setSelectedMarketType(marketTypeId);
    onSelectionChange({ 
      categoryId: selectedCategory, 
      disciplineId: selectedDiscipline, 
      marketTypeId 
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={selectedCategory?.toString() || ""} onValueChange={handleCategoryChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select category..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id.toString()}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="discipline">Discipline</Label>
          <Select 
            value={selectedDiscipline?.toString() || ""} 
            onValueChange={handleDisciplineChange}
            disabled={!selectedCategory}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select discipline..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Disciplines</SelectItem>
              {disciplines.map((discipline) => (
                <SelectItem key={discipline.id} value={discipline.id.toString()}>
                  {discipline.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="marketType">Market Type</Label>
          <Select 
            value={selectedMarketType?.toString() || ""} 
            onValueChange={handleMarketTypeChange}
            disabled={!selectedDiscipline}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select market type..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Market Types</SelectItem>
              {marketTypes.map((marketType) => (
                <SelectItem key={marketType.id} value={marketType.id.toString()}>
                  {marketType.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

export function MasterDataImport() {
  const [importing, setImporting] = useState(false);
  const { toast } = useToast();

  const handleImport = async () => {
    setImporting(true);
    try {
      const response = await apiRequest('/api/import_master_data', {
        method: 'POST',
      });

      toast({
        title: "Import successful",
        description: "Master data has been imported successfully.",
      });

      console.log('Import stats:', response.stats);
    } catch (error) {
      toast({
        title: "Import failed",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setImporting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Master Data Import
        </CardTitle>
        <CardDescription>
          Import global geographic and sport categorization data from external sources
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This will import the latest continent, country, city data and sport categories, 
            disciplines, and market types from the master data feed.
          </p>
          
          <Button 
            onClick={handleImport} 
            disabled={importing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${importing ? 'animate-spin' : ''}`} />
            {importing ? 'Importing...' : 'Import Master Data'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}