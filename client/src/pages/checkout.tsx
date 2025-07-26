import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
// Use placeholder key if not set for development
const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_placeholder_key_for_development';
const stripePromise = loadStripe(stripePublicKey);

const CheckoutForm = ({ planId, planName, planPrice }: { planId: string, planName: string, planPrice: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/dashboard?payment=success`,
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Payment Error",
        description: "An unexpected error occurred during payment processing.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Checkout
          <Badge variant="secondary">{planName}</Badge>
        </CardTitle>
        <CardDescription>
          Complete your payment for ${planPrice}/month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <PaymentElement 
            options={{
              layout: "tabs"
            }}
          />
          <Button 
            type="submit" 
            disabled={!stripe || !elements || isLoading}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              `Pay $${planPrice}/month`
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [planDetails, setPlanDetails] = useState<{ id: string, name: string, price: number } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get plan details from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const planId = urlParams.get('plan') || 'premium';
    const planName = urlParams.get('name') || 'Premium Plan';
    const planPrice = parseFloat(urlParams.get('price') || '29.99');

    setPlanDetails({ id: planId, name: planName, price: planPrice });

    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-checkout-session", { 
      planId,
      planName,
      amount: planPrice * 100 // Convert to cents
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          throw new Error('No client secret received');
        }
      })
      .catch((error) => {
        console.error('Checkout session error:', error);
        toast({
          title: "Checkout Error",
          description: "Failed to initialize payment. Please try again.",
          variant: "destructive",
        });
      });
  }, [toast]);

  if (!clientSecret || !planDetails) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-sm text-muted-foreground">Initializing checkout...</p>
        </div>
      </div>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <CheckoutForm 
          planId={planDetails.id} 
          planName={planDetails.name} 
          planPrice={planDetails.price} 
        />
      </Elements>
    </div>
  );
}