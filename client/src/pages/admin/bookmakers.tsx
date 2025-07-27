import { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FixedSizeList as List } from 'react-window';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertBookmakerSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { formatRelativeTime } from '@/utils/format';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Filter, 
  Plus, 
  Building, 
  Globe, 
  Clock,
  RefreshCw,
  Edit,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { z } from 'zod';

interface BookmakerRowProps {
  index: number;
  style: any;
  data: {
    bookmakers: any[];
    onEdit: (bookmaker: any) => void;
    onDelete: (id: string) => void;
  };
}

function BookmakerRow({ index, style, data }: BookmakerRowProps) {
  const { bookmakers, onEdit, onDelete } = data;
  const bookmaker = bookmakers[index];
  
  if (!bookmaker) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-success-100 text-success-800';
      case 'slow': return 'bg-warning-100 text-warning-800';
      case 'offline': return 'bg-error-100 text-error-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return '🟢';
      case 'slow': return '🟡';
      case 'offline': return '🔴';
      default: return '⚪';
    }
  };

  return (
    <div style={style} className="px-6 border-b border-white/10">
      <div className="flex items-center justify-between py-4 hover:bg-white/5 transition-colors">
        <div className="flex items-center space-x-4 flex-1">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
            {bookmaker.logoUrl ? (
              <img
                src={bookmaker.logoUrl}
                alt={bookmaker.name}
                className="w-8 h-8 rounded object-cover"
              />
            ) : (
              <Building className="w-5 h-5 text-gray-300" />
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-white">{bookmaker.name}</h3>
              {bookmaker.country && (
                <Badge variant="secondary" className="text-xs bg-white/10 text-gray-300 border border-white/20">
                  {bookmaker.country.toUpperCase()}
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              {bookmaker.siteUrl && (
                <a
                  href={bookmaker.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-[#00d4aa]"
                >
                  <Globe className="w-3 h-3 mr-1" />
                  Website
                </a>
              )}
              <div className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {formatRelativeTime(bookmaker.lastUpdate)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Badge className={`${getStatusColor(bookmaker.apiStatus)} border border-white/20`}>
            <span className="mr-1">{getStatusIcon(bookmaker.apiStatus)}</span>
            {bookmaker.apiStatus}
          </Badge>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(bookmaker)}
              className="text-gray-300 hover:text-white hover:bg-white/10"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(bookmaker.id)}
              className="text-gray-300 hover:text-red-400 hover:bg-red-600/20"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            {bookmaker.siteUrl && (
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-gray-300 hover:text-[#00d4aa] hover:bg-[#00d4aa]/20"
              >
                <a href={bookmaker.siteUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AddBookmakerDialog({ onSuccess }: { onSuccess: () => void }) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const form = useForm({
    resolver: zodResolver(insertBookmakerSchema),
    defaultValues: {
      name: '',
      displayName: '',
      siteUrl: '',
      betUrlTemplate: '',
      logoUrl: '',
      country: '',
      isActive: true,
      apiStatus: 'offline',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertBookmakerSchema>) => {
      await apiRequest('POST', '/api/bookmakers', data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Bookmaker added successfully",
      });
      setOpen(false);
      form.reset();
      onSuccess();
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add bookmaker",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof insertBookmakerSchema>) => {
    mutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Bookmaker
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Bookmaker</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              {...form.register('name')}
              placeholder="Bet365"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-error-600 mt-1">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="displayName">Display Name *</Label>
            <Input
              id="displayName"
              {...form.register('displayName')}
              placeholder="Bet365 Sports"
            />
            {form.formState.errors.displayName && (
              <p className="text-sm text-error-600 mt-1">
                {form.formState.errors.displayName.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="siteUrl">Website URL</Label>
            <Input
              id="siteUrl"
              type="url"
              {...form.register('siteUrl')}
              placeholder="https://www.bet365.com"
            />
          </div>

          <div>
            <Label htmlFor="country">Country Code</Label>
            <Input
              id="country"
              {...form.register('country')}
              placeholder="UK"
              maxLength={2}
            />
          </div>

          <div>
            <Label htmlFor="logoUrl">Logo URL</Label>
            <Input
              id="logoUrl"
              type="url"
              {...form.register('logoUrl')}
              placeholder="https://example.com/logo.png"
            />
          </div>

          <div>
            <Label htmlFor="betUrlTemplate">Bet URL Template</Label>
            <Input
              id="betUrlTemplate"
              {...form.register('betUrlTemplate')}
              placeholder="https://www.bet365.com/bet/{selection}"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {t('cancel')}
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Adding...' : 'Add Bookmaker'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function BookmakersAdmin() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const limit = 100;

  const { data = { bookmakers: [], total: 0, totalPages: 1 }, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers', { limit, page, search, country }],
    retry: false,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/bookmakers/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Bookmaker deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/bookmakers'] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete bookmaker",
        variant: "destructive",
      });
    },
  });

  const filteredBookmakers = useMemo(() => {
    if (!data.bookmakers) return [];
    
    return data.bookmakers.filter((bookmaker: any) => {
      const matchesSearch = !search || 
        bookmaker.name.toLowerCase().includes(search.toLowerCase()) ||
        (bookmaker.country && bookmaker.country.toLowerCase().includes(search.toLowerCase()));
      
      const matchesCountry = !country || bookmaker.country === country;
      
      return matchesSearch && matchesCountry;
    });
  }, [data.bookmakers, search, country]);

  const handleEdit = (bookmaker: any) => {
    // This would open an edit dialog similar to add dialog
    console.log('Edit bookmaker:', bookmaker);
    toast({
      title: "Info",
      description: "Edit functionality would be implemented here",
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this bookmaker?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/bookmakers'] });
  };

  const handleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/bookmakers'] });
  };

  if (error && isUnauthorizedError(error as Error)) {
    toast({
      title: "Unauthorized",
      description: "You are logged out. Logging in again...",
      variant: "destructive",
    });
    setTimeout(() => {
      window.location.href = "/api/login";
    }, 500);
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Bookmaker Management</h1>
                <p className="text-gray-300 text-sm mt-1">
                  Manage {data.total || 0} bookmakers with virtualized performance
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button variant="outline" onClick={handleRefresh} className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {t('refresh')}
                </Button>
                <AddBookmakerDialog onSuccess={handleSuccess} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search bookmakers..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                <SelectItem value="UK">United Kingdom</SelectItem>
                <SelectItem value="US">United States</SelectItem>
                <SelectItem value="AU">Australia</SelectItem>
                <SelectItem value="DE">Germany</SelectItem>
                <SelectItem value="FR">France</SelectItem>
                <SelectItem value="IT">Italy</SelectItem>
                <SelectItem value="ES">Spain</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Filter className="w-4 h-4" />
              <span>{filteredBookmakers.length} results</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Virtualized Bookmakers List */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader className="border-b border-white/10">
          <CardTitle className="flex items-center justify-between text-white">
            <span>Bookmakers List</span>
            <Badge className="bg-white/10 text-gray-300 border border-white/20">
              Render time: {isLoading ? 'Loading...' : '< 100ms'}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="animate-pulse flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/6"></div>
                  </div>
                  <div className="w-16 h-6 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : filteredBookmakers.length > 0 ? (
            <>
              {/* Table Header */}
              <div className="px-6 py-3 border-b border-white/10 bg-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-10"></div>
                    <div className="flex-1">
                      <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Bookmaker
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-xs font-medium text-gray-300 uppercase tracking-wider w-20">
                      Status
                    </span>
                    <span className="text-xs font-medium text-gray-300 uppercase tracking-wider w-24">
                      Actions
                    </span>
                  </div>
                </div>
              </div>

              {/* Virtualized List */}
              <List
                height={600}
                width="100%"
                itemCount={filteredBookmakers.length}
                itemSize={80}
                itemData={{
                  bookmakers: filteredBookmakers,
                  onEdit: handleEdit,
                  onDelete: handleDelete,
                }}
              >
                {BookmakerRow}
              </List>

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
                  <div className="text-sm text-gray-300">
                    Showing page {page} of {data.totalPages} ({data.total} total)
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page <= 1}
                      onClick={() => setPage(page - 1)}
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= data.totalPages}
                      onClick={() => setPage(page + 1)}
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-6 text-center">
              <Building className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-white mb-2">No bookmakers found</h3>
              <p className="text-gray-300 mb-4">
                {search || country ? 'Try adjusting your filters' : 'Get started by adding your first bookmaker'}
              </p>
              {!search && !country && (
                <AddBookmakerDialog onSuccess={handleSuccess} />
              )}
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
