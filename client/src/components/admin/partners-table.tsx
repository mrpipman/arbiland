import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Pencil, Trash2, Plus, ExternalLink } from "lucide-react";

// Partner form schema
const partnerFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().optional(),
  description: z.string().optional(),
  logo: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  website: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  category: z.enum(["bookmaker", "payment", "tool", "service"]),
  partnershipType: z.enum(["exclusive", "preferred", "standard"]),
  isActive: z.boolean().default(true),
  priority: z.number().min(0).max(100).default(0),
  offerTitle: z.string().min(1, "Offer title is required"),
  offerDescription: z.string().optional(),
  discountType: z.enum(["percentage", "fixed_amount", "bonus", "free_trial", "fee_waiver", "free_bet"]),
  discountValue: z.string().optional(),
  promoCode: z.string().optional(),
  termsAndConditions: z.string().optional(),
  minimumDeposit: z.string().optional(),
  maxClaims: z.number().positive().optional(),
  contactEmail: z.string().email("Must be a valid email").optional().or(z.literal("")),
  affiliateLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  commissionRate: z.string().optional(),
});

type PartnerFormData = z.infer<typeof partnerFormSchema>;

interface Partner {
  id: number;
  name: string;
  slug: string;
  description?: string;
  logo?: string;
  website?: string;
  category: string;
  partnershipType: string;
  isActive: boolean;
  priority: number;
  offerTitle: string;
  offerDescription?: string;
  discountType: string;
  discountValue?: string;
  promoCode?: string;
  termsAndConditions?: string;
  minimumDeposit?: string;
  maxClaims?: number;
  currentClaims: number;
  contactEmail?: string;
  affiliateLink?: string;
  commissionRate?: string;
  createdAt: string;
  totalRevenue?: string;
  conversionRate?: string;
  avgClaimsPerDay?: number;
}

export default function PartnersTable() {
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterActive, setFilterActive] = useState("all");

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch partners
  const { data: partnersData, isLoading } = useQuery({
    queryKey: ["/api/admin/partners", filterCategory, filterActive, searchQuery],
    queryFn: () => {
      const params = new URLSearchParams();
      if (filterCategory && filterCategory !== "all") params.append("category", filterCategory);
      if (filterActive && filterActive !== "all") params.append("active", filterActive);
      if (searchQuery) params.append("search", searchQuery);
      
      return fetch(`/api/admin/partners?${params.toString()}`).then(res => res.json());
    },
  });

  const partners = partnersData?.partners || [];
  const stats = partnersData?.stats;

  // Create partner form
  const createForm = useForm<PartnerFormData>({
    resolver: zodResolver(partnerFormSchema),
    defaultValues: {
      isActive: true,
      priority: 0,
      category: "bookmaker",
      partnershipType: "standard",
      discountType: "percentage",
    },
  });

  // Edit partner form
  const editForm = useForm<PartnerFormData>({
    resolver: zodResolver(partnerFormSchema),
  });

  // Create partner mutation
  const createPartnerMutation = useMutation({
    mutationFn: (data: PartnerFormData) => apiRequest("/api/admin/partners", "POST", data),
    onSuccess: () => {
      toast({ title: "Partner created successfully" });
      setIsCreateDialogOpen(false);
      createForm.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/admin/partners"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to create partner",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update partner mutation
  const updatePartnerMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: PartnerFormData }) =>
      apiRequest(`/api/admin/partners/${id}`, "PUT", data),
    onSuccess: () => {
      toast({ title: "Partner updated successfully" });
      setEditingPartner(null);
      queryClient.invalidateQueries({ queryKey: ["/api/admin/partners"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to update partner",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete partner mutation
  const deletePartnerMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/admin/partners/${id}`, "DELETE"),
    onSuccess: () => {
      toast({ title: "Partner deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/partners"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to delete partner",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleEdit = (partner: Partner) => {
    setEditingPartner(partner);
    editForm.reset({
      name: partner.name,
      slug: partner.slug,
      description: partner.description || "",
      logo: partner.logo || "",
      website: partner.website || "",
      category: partner.category as any,
      partnershipType: partner.partnershipType as any,
      isActive: partner.isActive,
      priority: partner.priority,
      offerTitle: partner.offerTitle,
      offerDescription: partner.offerDescription || "",
      discountType: partner.discountType as any,
      discountValue: partner.discountValue || "",
      promoCode: partner.promoCode || "",
      termsAndConditions: partner.termsAndConditions || "",
      minimumDeposit: partner.minimumDeposit || "",
      maxClaims: partner.maxClaims,
      contactEmail: partner.contactEmail || "",
      affiliateLink: partner.affiliateLink || "",
      commissionRate: partner.commissionRate || "",
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this partner?")) {
      deletePartnerMutation.mutate(id);
    }
  };

  const renderPartnerForm = (form: typeof createForm, onSubmit: (data: PartnerFormData) => void) => (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Partner Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Bet365 Premium" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug</FormLabel>
                <FormControl>
                  <Input placeholder="bet365-premium" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Brief description of the partner..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="logo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Logo URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://example.com/logo.png" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website</FormLabel>
                <FormControl>
                  <Input placeholder="https://bet365.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="bookmaker">Bookmaker</SelectItem>
                    <SelectItem value="payment">Payment</SelectItem>
                    <SelectItem value="tool">Tool</SelectItem>
                    <SelectItem value="service">Service</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="partnershipType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Partnership Type *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="exclusive">Exclusive</SelectItem>
                    <SelectItem value="preferred">Preferred</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="priority"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Priority (0-100)</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min="0" 
                    max="100" 
                    {...field} 
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="offerTitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Offer Title *</FormLabel>
              <FormControl>
                <Input placeholder="100% Welcome Bonus up to $200" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="offerDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Offer Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Detailed description of the offer..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="discountType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Discount Type *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed_amount">Fixed Amount</SelectItem>
                    <SelectItem value="bonus">Bonus</SelectItem>
                    <SelectItem value="free_trial">Free Trial</SelectItem>
                    <SelectItem value="fee_waiver">Fee Waiver</SelectItem>
                    <SelectItem value="free_bet">Free Bet</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="discountValue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Discount Value</FormLabel>
                <FormControl>
                  <Input placeholder="100% up to $200" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="promoCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Promo Code</FormLabel>
                <FormControl>
                  <Input placeholder="TASKFLOW200" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="minimumDeposit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Minimum Deposit</FormLabel>
                <FormControl>
                  <Input placeholder="$20" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="maxClaims"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Max Claims</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="1000 (leave empty for unlimited)" 
                    {...field} 
                    onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="termsAndConditions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Terms and Conditions</FormLabel>
              <FormControl>
                <Textarea placeholder="Detailed terms and conditions..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="contactEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Email</FormLabel>
                <FormControl>
                  <Input placeholder="partners@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="affiliateLink"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Affiliate Link</FormLabel>
                <FormControl>
                  <Input placeholder="https://partner.com/signup" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="commissionRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Commission Rate</FormLabel>
                <FormControl>
                  <Input placeholder="25%" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="isActive"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Active Partner</FormLabel>
                <div className="text-sm text-muted-foreground">
                  Enable this partner to be visible to users
                </div>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-4">
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => editingPartner ? setEditingPartner(null) : setIsCreateDialogOpen(false)}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={createPartnerMutation.isPending || updatePartnerMutation.isPending}
          >
            {editingPartner ? "Update" : "Create"} Partner
          </Button>
        </div>
      </form>
    </Form>
  );

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.totalPartners}</div>
            <div className="text-sm text-blue-600 dark:text-blue-400">Total Partners</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.activePartners}</div>
            <div className="text-sm text-green-600 dark:text-green-400">Active Partners</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.totalClaims}</div>
            <div className="text-sm text-purple-600 dark:text-purple-400">Total Claims</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.totalRevenue}</div>
            <div className="text-sm text-orange-600 dark:text-orange-400">Total Revenue</div>
          </div>
          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stats.avgConversionRate}</div>
            <div className="text-sm text-indigo-600 dark:text-indigo-400">Avg Conversion</div>
          </div>
        </div>
      )}

      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Partners Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage exclusive partnerships and premium content offers</p>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Partner
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Partner</DialogTitle>
            </DialogHeader>
            {renderPartnerForm(createForm, (data) => createPartnerMutation.mutate(data))}
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search partners..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="bookmaker">Bookmaker</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
            <SelectItem value="tool">Tool</SelectItem>
            <SelectItem value="service">Service</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={filterActive} onValueChange={setFilterActive}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All partners" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All partners</SelectItem>
            <SelectItem value="true">Active only</SelectItem>
            <SelectItem value="false">Inactive only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Partners Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Partner</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Offer</TableHead>
              <TableHead>Claims</TableHead>
              <TableHead>Revenue</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  Loading partners...
                </TableCell>
              </TableRow>
            ) : partners.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  No partners found
                </TableCell>
              </TableRow>
            ) : (
              partners.map((partner: Partner) => (
                <TableRow key={partner.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {partner.logo && (
                        <img src={partner.logo} alt={partner.name} className="w-8 h-8 rounded" />
                      )}
                      <div>
                        <div className="font-medium">{partner.name}</div>
                        <div className="text-sm text-gray-500">{partner.description}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{partner.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={partner.partnershipType === 'exclusive' ? 'default' : 
                              partner.partnershipType === 'preferred' ? 'secondary' : 'outline'}
                    >
                      {partner.partnershipType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{partner.offerTitle}</div>
                      <div className="text-sm text-gray-500">{partner.discountValue}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {partner.currentClaims}{partner.maxClaims ? `/${partner.maxClaims}` : ''}
                      </div>
                      <div className="text-sm text-gray-500">
                        {partner.avgClaimsPerDay?.toFixed(1)}/day
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{partner.totalRevenue}</div>
                      <div className="text-sm text-gray-500">{partner.conversionRate}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={partner.isActive ? "default" : "secondary"}>
                      {partner.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-2">
                      {partner.website && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(partner.website, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(partner)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(partner.id)}
                        disabled={deletePartnerMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Edit Partner Dialog */}
      <Dialog open={!!editingPartner} onOpenChange={(open) => !open && setEditingPartner(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Partner: {editingPartner?.name}</DialogTitle>
          </DialogHeader>
          {editingPartner && renderPartnerForm(editForm, (data) => 
            updatePartnerMutation.mutate({ id: editingPartner.id, data })
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}