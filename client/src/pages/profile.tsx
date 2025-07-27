import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlobalSidebar } from "@/components/GlobalSidebar";
import { useAuth } from "@/hooks/useAuth";
import { User, Mail, Shield, Settings, Crown } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0B193D] flex">
      <GlobalSidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header Card - Separated from sidebar */}
        <div className="border-b border-white/10 bg-[#0B193D] pl-80 pr-12">
          <div className="py-12">
            <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
              <CardContent className="p-10">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-[#00d4aa] rounded-xl flex items-center justify-center shadow-lg">
                    <User className="text-white w-9 h-9" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold text-white mb-2">Profile Settings</h1>
                    <p className="text-gray-300 text-xl">Manage your account and preferences</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 pl-80 pr-12 py-12">
          <div className="max-w-none">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                <CardHeader className="p-10">
                  <CardTitle className="text-white flex items-center text-2xl">
                    <User className="w-7 h-7 mr-4" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 px-10 pb-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-gray-300">Full Name</Label>
                      <Input
                        id="name"
                        value={(user as any)?.name || 'John Doe'}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={(user as any)?.email || 'user@example.com'}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="timezone" className="text-gray-300">Timezone</Label>
                    <Input
                      id="timezone"
                      value="UTC+1 (Europe/Rome)"
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="Select timezone"
                    />
                  </div>

                  <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Account Status */}
            <div>
              <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm mb-6">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Crown className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Account Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Plan</span>
                      <span className="text-[#00d4aa] font-medium">Premium</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Status</span>
                      <span className="text-green-400 font-medium">Active</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Next Billing</span>
                      <span className="text-white font-medium">Feb 28, 2024</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Security */}
              <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                    Enable 2FA
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}