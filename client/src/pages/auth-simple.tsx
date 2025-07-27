import { Button } from "@/components/ui/button";

export default function AuthSimple() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B193D' }}>
      <div className="max-w-md w-full mx-auto p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to ArbiBoard</h1>
          <p className="text-white/70 mb-8">Professional sports betting arbitrage platform</p>
          
          <Button
            onClick={() => window.location.href = "/api/login"}
            className="w-full bg-[#00d4aa] text-[#0B193D] hover:bg-[#00d4aa]/90 text-lg py-3 font-medium transition-all duration-200"
          >
            Continue with Replit
          </Button>
          
          <p className="text-white/60 text-sm mt-4">
            Secure access powered by Replit Auth
          </p>
        </div>
      </div>
    </div>
  );
}