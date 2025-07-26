
import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';

interface BookmakerOption {
  id: string;
  name: string;
  logo: string;
  score: number;
  recommended: boolean;
}

export function useBookmakerPicker() {
  const { user } = useAuth();
  const [bookmakers, setBookmakers] = useState<BookmakerOption[]>([]);
  const [selectedBookmaker, setSelectedBookmaker] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchNextBookmaker = async () => {
    if (!user) return null;
    
    setLoading(true);
    try {
      const response = await fetch('/api/bet-router/next', {
        headers: { 'Authorization': `Bearer ${user.id}` }
      });
      
      if (response.ok) {
        const { bookmakerId } = await response.json();
        setSelectedBookmaker(bookmakerId);
        return bookmakerId;
      }
    } catch (error) {
      console.error('Failed to get next bookmaker:', error);
    } finally {
      setLoading(false);
    }
    
    return null;
  };

  const fetchBookmakerOptions = async () => {
    if (!user) return;
    
    try {
      const response = await fetch('/api/bet-router/options', {
        headers: { 'Authorization': `Bearer ${user.id}` }
      });
      
      if (response.ok) {
        const options = await response.json();
        setBookmakers(options);
      }
    } catch (error) {
      console.error('Failed to fetch bookmaker options:', error);
    }
  };

  useEffect(() => {
    fetchBookmakerOptions();
  }, [user]);

  return {
    bookmakers,
    selectedBookmaker,
    loading,
    fetchNextBookmaker,
    setSelectedBookmaker,
    refreshOptions: fetchBookmakerOptions
  };
}
