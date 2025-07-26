import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  ExternalLink, 
  Star, 
  Clock, 
  Users, 
  Gift, 
  Percent, 
  DollarSign,
  CheckCircle,
  Calendar
} from "lucide-react";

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
  expiryDate?: string;
  maxClaims?: number;
  currentClaims: number;
  affiliateLink?: string;
  commissionRate?: string;
  createdAt: string;
  updatedAt: string;
}

const CATEGORY_LABELS = {
  bookmaker: "Bookmaker",
  payment: "Payment",
  tool: "Tool",
  service: "Service"
};

const DISCOUNT_TYPE_ICONS = {
  percentage: Percent,
  fixed_amount: DollarSign,
  bonus: Gift,
  free_trial: Clock,
  fee_waiver: CheckCircle,
  free_bet: Star
};

const PARTNERSHIP_COLORS = {
  exclusive: "bg-gradient-to-r from-purple-500 to-pink-500",
  preferred: "bg-gradient-to-r from-blue-500 to-indigo-500",
  standard: "bg-gradient-to-r from-gray-500 to-gray-600"
};

export default function ExclusiveDealsSection() {
  const [filterCategory, setFilterCategory] = useState("all");
  const [claimingOfferId, setClaimingOfferId] = useState<number | null>(null);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch partners
  const { data: partnersData, isLoading } = useQuery({
    queryKey: ["/api/partners", filterCategory],
    queryFn: () => {
      const params = new URLSearchParams();
      if (filterCategory && filterCategory !== "all") params.append("category", filterCategory);
      params.append("active", "true");
      
      return fetch(`/api/partners?${params.toString()}`).then(res => res.json());
    },
  });

  const partners = partnersData?.partners || [];

  // Claim offer mutation
  const claimOfferMutation = useMutation({
    mutationFn: (partnerId: number) => {
      setClaimingOfferId(partnerId);
      return apiRequest(`/api/partners/${partnerId}/claim`, "POST", {
        referralSource: "dashboard",
        userAgent: navigator.userAgent,
        ipAddress: null // Will be detected server-side
      });
    },
    onSuccess: (data: any) => {
      toast({
        title: "Offer Claimed Successfully!",
        description: data.message,
      });
      
      // Redirect to partner's affiliate link
      if (data.redirectUrl) {
        window.open(data.redirectUrl, '_blank');
      }
      
      queryClient.invalidateQueries({ queryKey: ["/api/partners"] });
      setClaimingOfferId(null);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Claim Offer",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
      setClaimingOfferId(null);
    },
  });

  const handleClaimOffer = (partnerId: number) => {
    claimOfferMutation.mutate(partnerId);
  };

  const isOfferExpired = (expiryDate?: string) => {
    if (!expiryDate) return false;
    return new Date(expiryDate) < new Date();
  };

  const isOfferLimitReached = (partner: Partner) => {
    if (!partner.maxClaims) return false;
    return partner.currentClaims >= partner.maxClaims;
  };

  const getDaysRemaining = (expiryDate?: string) => {
    if (!expiryDate) return null;
    const days = Math.ceil((new Date(expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  const getAvailabilityText = (partner: Partner) => {
    if (isOfferExpired(partner.expiryDate)) return "Expired";
    if (isOfferLimitReached(partner)) return "Limit reached";
    
    const remaining = partner.maxClaims ? partner.maxClaims - partner.currentClaims : null;
    return remaining ? `${remaining} remaining` : "Unlimited";
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Exclusive Deals & Premium Content</h2>
            <p className="text-gray-600 dark:text-gray-400">Special offers from our trusted partners</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-4">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </CardContent>
              <CardFooter>
                <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Exclusive Deals & Premium Content</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Special offers from our trusted partners - claim exclusive discounts and bonuses
          </p>
        </div>

        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="bookmaker">Bookmakers</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
            <SelectItem value="tool">Tools</SelectItem>
            <SelectItem value="service">Services</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Partners Grid */}
      {partners.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="text-gray-500 dark:text-gray-400">
            <Gift className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No exclusive deals available</h3>
            <p>Check back later for special offers from our partners</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner: Partner) => {
            const DiscountIcon = DISCOUNT_TYPE_ICONS[partner.discountType as keyof typeof DISCOUNT_TYPE_ICONS] || Gift;
            const daysRemaining = getDaysRemaining(partner.expiryDate);
            const isExpired = isOfferExpired(partner.expiryDate);
            const isLimitReached = isOfferLimitReached(partner);
            const canClaim = !isExpired && !isLimitReached;
            const isClaiming = claimingOfferId === partner.id;

            return (
              <Card key={partner.id} className="overflow-hidden hover:shadow-lg transition-all duration-200">
                {/* Partnership Type Banner */}
                <div className={`h-2 ${PARTNERSHIP_COLORS[partner.partnershipType as keyof typeof PARTNERSHIP_COLORS]}`} />
                
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      {partner.logo && (
                        <img 
                          src={partner.logo} 
                          alt={partner.name} 
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <CardTitle className="text-lg">{partner.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {CATEGORY_LABELS[partner.category as keyof typeof CATEGORY_LABELS]}
                          </Badge>
                          <Badge 
                            variant={partner.partnershipType === 'exclusive' ? 'default' : 
                                    partner.partnershipType === 'preferred' ? 'secondary' : 'outline'}
                            className="text-xs"
                          >
                            {partner.partnershipType}
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    
                    {partner.website && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => window.open(partner.website, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Offer Title */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DiscountIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-semibold text-blue-900 dark:text-blue-100">{partner.offerTitle}</h3>
                    </div>
                    
                    {partner.discountValue && (
                      <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                        {partner.discountValue}
                      </div>
                    )}
                    
                    {partner.promoCode && (
                      <div className="mt-2">
                        <Badge variant="secondary" className="font-mono">
                          Code: {partner.promoCode}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  {partner.offerDescription && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                      {partner.offerDescription}
                    </p>
                  )}

                  {/* Offer Details */}
                  <div className="space-y-2 text-sm">
                    {partner.minimumDeposit && (
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          Min deposit: {partner.minimumDeposit}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {getAvailabilityText(partner)}
                      </span>
                    </div>
                    
                    {daysRemaining !== null && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className={`text-sm ${daysRemaining <= 7 ? 'text-orange-600 dark:text-orange-400' : 'text-gray-600 dark:text-gray-400'}`}>
                          {daysRemaining > 0 ? `${daysRemaining} days remaining` : 'Expires today'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Terms Preview */}
                  {partner.termsAndConditions && (
                    <details className="text-xs text-gray-500 dark:text-gray-400">
                      <summary className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">
                        Terms & Conditions
                      </summary>
                      <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded text-xs">
                        {partner.termsAndConditions}
                      </div>
                    </details>
                  )}
                </CardContent>

                <CardFooter>
                  <Button 
                    className="w-full" 
                    onClick={() => handleClaimOffer(partner.id)}
                    disabled={!canClaim || isClaiming}
                    variant={canClaim ? "default" : "secondary"}
                  >
                    {isClaiming ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Claiming...</span>
                      </div>
                    ) : isExpired ? (
                      "Offer Expired"
                    ) : isLimitReached ? (
                      "Limit Reached"
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Gift className="w-4 h-4" />
                        <span>Claim Offer</span>
                      </div>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
        <CardContent className="p-6 text-center">
          <div className="max-w-md mx-auto">
            <Star className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              More Exclusive Deals Coming Soon
            </h3>
            <p className="text-blue-700 dark:text-blue-300 text-sm">
              We're constantly negotiating new partnerships to bring you the best offers. 
              Check back regularly for new exclusive deals and premium content access.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}