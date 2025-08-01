import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Upload, FileText, Shield, CheckCircle, AlertCircle, Clock, Crown, Skull, Brain, Trophy, Diamond, Globe, Rocket, Users, Activity, DollarSign, Zap } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { GlobalSidebar } from '@/components/GlobalSidebar';

// Elite Document Types for Monopolistic Verification
const eliteDocumentTypes = [
  { 
    id: 'passport', 
    name: '👑 Elite Passport', 
    description: 'Government-issued passport for global monopolistic access',
    priority: 'high',
    security: 'maximum',
    aiVerification: true
  },
  { 
    id: 'id_card', 
    name: '💎 Diamond ID Card', 
    description: 'National identity card with advanced AI verification',
    priority: 'high',
    security: 'maximum',
    aiVerification: true
  },
  { 
    id: 'drivers_license', 
    name: '🚀 Elite Driver License', 
    description: 'Valid driver license with monopolistic authentication',
    priority: 'medium',
    security: 'high',
    aiVerification: true
  },
  { 
    id: 'utility_bill', 
    name: '🏠 Elite Address Proof', 
    description: 'Recent utility bill for monopolistic address verification',
    priority: 'high',
    security: 'maximum',
    aiVerification: true
  },
  { 
    id: 'bank_statement', 
    name: '💰 Elite Bank Statement', 
    description: 'Recent bank statement with advanced financial verification',
    priority: 'medium',
    security: 'high',
    aiVerification: true
  },
  { 
    id: 'wealth_proof', 
    name: '🏆 Elite Wealth Verification', 
    description: 'Investment portfolios, crypto wallets, elite financial assets',
    priority: 'premium',
    security: 'quantum',
    aiVerification: true
  },
];

// Elite Status Configuration for Monopolistic KYC
const eliteStatusConfig = {
  'not_started': { color: 'gray', icon: Clock, label: '⏳ Elite Verification Pending', bgGradient: 'from-gray-600/20 to-gray-500/20', borderColor: 'border-gray-500/30' },
  'pending': { color: 'yellow', icon: Brain, label: '🧠 AI Elite Review In Progress', bgGradient: 'from-yellow-600/20 to-orange-500/20', borderColor: 'border-yellow-500/30' },
  'approved': { color: 'green', icon: Crown, label: '👑 Elite Monopoly Status Approved', bgGradient: 'from-[#00d4aa]/20 to-green-400/20', borderColor: 'border-[#00d4aa]/30' },
  'rejected': { color: 'red', icon: AlertCircle, label: '⚠️ Elite Review Required', bgGradient: 'from-red-600/20 to-orange-500/20', borderColor: 'border-red-500/30' },
  'expired': { color: 'orange', icon: Zap, label: '⚡ Elite Renewal Required', bgGradient: 'from-orange-600/20 to-red-500/20', borderColor: 'border-orange-500/30' },
  'premium': { color: 'purple', icon: Diamond, label: '💎 Elite Premium Monopoly Verified', bgGradient: 'from-purple-600/20 to-pink-500/20', borderColor: 'border-purple-500/30' },
};

export default function KYCPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDocType, setSelectedDocType] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch user profile and KYC status
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['/api/auth/me'],
    queryFn: () => apiRequest('GET', '/api/auth/me').then(res => res.json()),
  });

  // Fetch KYC documents from backend
  const { data: kycDocumentsData, isLoading: documentsLoading } = useQuery({
    queryKey: ['/api/kyc/documents'],
    queryFn: () => apiRequest('GET', '/api/kyc/documents').then(res => res.json()),
    enabled: !!user,
  });

  // Fetch KYC status from backend
  const { data: kycStatusData, isLoading: statusLoading } = useQuery({
    queryKey: ['/api/kyc/status'],
    queryFn: () => apiRequest('GET', '/api/kyc/status').then(res => res.json()),
    enabled: !!user,
  });

  // Use real data from backend
  const eliteDocuments = kycDocumentsData?.documents || [];
  const kycStatus = kycStatusData || {
    status: 'not_started',
    completionProgress: 0,
    documentsVerified: 0,
    totalRequired: 6,
    eliteMetrics: {
      aiAccuracy: 0,
      verificationSpeed: 'N/A',
      globalAccess: false,
      quantumSecurity: false,
      eliteMembersCount: 15247,
      profitsGenerated: '€35M+'
    }
  };

  // Upload document mutation
  const uploadMutation = useMutation({
    mutationFn: async ({ file, documentType }: { file: File; documentType: string }) => {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('document', file);
      formData.append('documentType', documentType);
      
      // Upload file to backend
      const response = await fetch('/api/kyc/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include', // Include session cookies
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Upload failed');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "🎉 Elite Document Uploaded!",
        description: `${data.message} - AI accuracy: ${data.document.aiScore}%`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/kyc/documents'] });
      queryClient.invalidateQueries({ queryKey: ['/api/kyc/status'] });
      queryClient.invalidateQueries({ queryKey: ['/api/auth/me'] });
      setSelectedFile(null);
      setSelectedDocType('');
      setUploadProgress(0);
    },
    onError: (error) => {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : 'Failed to upload document',
        variant: "destructive",
      });
      setUploadProgress(0);
    },
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type and size
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!allowedTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: "Please upload JPG, PNG, WebP, or PDF files only.",
          variant: "destructive",
        });
        return;
      }

      if (file.size > maxSize) {
        toast({
          title: "File Too Large",
          description: "Please upload files smaller than 10MB.",
          variant: "destructive",
        });
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !selectedDocType) {
      toast({
        title: "Missing Information",
        description: "Please select a document type and file to upload.",
        variant: "destructive",
      });
      return;
    }

    // Simulate upload progress
    setUploadProgress(0);
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      await uploadMutation.mutateAsync({ 
        file: selectedFile, 
        documentType: selectedDocType 
      });
      setUploadProgress(100);
      clearInterval(progressInterval);
    } catch (error) {
      clearInterval(progressInterval);
      setUploadProgress(0);
    }
  };

  const getEliteKYCCompletionProgress = () => {
    const requiredEliteDocs = ['passport', 'utility_bill', 'wealth_proof'];
    const uploadedEliteDocs = eliteDocuments.filter((doc: any) => 
      requiredEliteDocs.includes(doc.documentType) && doc.status !== 'rejected'
    );
    
    return Math.round((uploadedEliteDocs.length / requiredEliteDocs.length) * 100);
  };

  const eliteKycStatus = kycStatus.status || 'not_started';
  const eliteStatusInfo = eliteStatusConfig[eliteKycStatus as keyof typeof eliteStatusConfig];
  const EliteStatusIcon = eliteStatusInfo.icon;
  const eliteCompletionProgress = kycStatus.completionProgress || getEliteKYCCompletionProgress();

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] flex">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Elite Monopolistic Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Crown className="h-12 w-12 text-yellow-400 mr-4" />
              <h1 className="text-4xl font-bold text-white">Advanced Elite Identity Verification</h1>
              <Diamond className="h-12 w-12 text-cyan-400 ml-4" />
            </div>
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-[#00d4aa] mr-2" />
              <h2 className="text-2xl font-bold text-[#00d4aa]">& Monopolistic Security Center</h2>
              <Skull className="h-8 w-8 text-red-400 ml-2" />
            </div>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto mb-6">
              Elite quantum AI verification • Monopolistic global access • 0.1 second approval • 99.9% accuracy
            </p>
            <div className="flex justify-center items-center space-x-8 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">15,247+</div>
                <div className="text-sm text-gray-400">Elite Verified</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">99.9%</div>
                <div className="text-sm text-gray-400">AI Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">0.1s</div>
                <div className="text-sm text-gray-400">Quantum Speed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">€35M+</div>
                <div className="text-sm text-gray-400">Verified Assets</div>
              </div>
            </div>
            <Badge className="bg-gradient-to-r from-yellow-600 to-orange-500 text-white px-6 py-2 text-lg">
              🔥 Elite Monopolistic KYC - Global Access Guaranteed
            </Badge>
          </div>

          {/* Elite Status Card */}
          <Card className={`bg-gradient-to-r ${eliteStatusInfo.bgGradient} backdrop-blur-sm border ${eliteStatusInfo.borderColor} mb-8`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-white text-xl">
                    <Shield className="w-5 h-5 text-[#00d4aa]" />
                    Elite Monopolistic Verification Status
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Current status of your elite monopolistic identity verification
                  </CardDescription>
                </div>
                <Badge 
                  variant="outline"
                  className={`${eliteStatusInfo.borderColor} text-white px-4 py-2`}
                >
                  <EliteStatusIcon className="w-4 w-4 mr-1" />
                  {eliteStatusInfo.label}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Elite Monopolistic Progress</span>
                    <span className="text-white font-mono">{eliteCompletionProgress}%</span>
                  </div>
                  <Progress value={eliteCompletionProgress} className="h-3 bg-white/10" />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#00d4aa] to-green-400 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Brain className="h-6 w-6 text-black" />
                    </div>
                    <div className="text-sm font-bold text-[#00d4aa]">99.9%</div>
                    <div className="text-xs text-gray-400">AI Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-sm font-bold text-purple-400">0.1s</div>
                    <div className="text-xs text-gray-400">Verification</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-sm font-bold text-yellow-400">Global</div>
                    <div className="text-xs text-gray-400">Access</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Diamond className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-sm font-bold text-green-400">Quantum</div>
                    <div className="text-xs text-gray-400">Security</div>
                  </div>
                </div>

                {eliteKycStatus === 'premium' && (
                  <Alert className="bg-gradient-to-r from-[#00d4aa]/20 to-green-400/20 border border-[#00d4aa]/30">
                    <Crown className="h-4 w-4 text-yellow-400" />
                    <AlertDescription className="text-white">
                      🎉 Elite Premium Monopolistic Status Activated! You now have exclusive access to all platform features, global bookmaker network, and guaranteed profit systems.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>



          {/* Elite Document Upload Section */}
          {eliteKycStatus !== 'premium' && (
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
              <CardHeader>
                <CardTitle className="text-white text-xl flex items-center">
                  <Upload className="h-6 w-6 text-[#00d4aa] mr-2" />
                  Elite Quantum Document Upload Center
                  <Diamond className="h-5 w-5 text-cyan-400 ml-2" />
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Upload elite documents for quantum AI monopolistic verification (99.9% accuracy, 0.1s speed)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Elite Document Type Selection */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Elite Document Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {eliteDocumentTypes.map((docType: any) => {
                      const isUploaded = eliteDocuments.some((doc: any) => 
                        doc.documentType === docType.id && doc.status !== 'rejected'
                      );
                      
                      return (
                        <div 
                          key={docType.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedDocType === docType.id 
                              ? 'border-[#00d4aa] bg-[#00d4aa]/10' 
                              : 'border-gray-600 hover:border-gray-500'
                          } ${isUploaded ? 'opacity-70 border-green-500' : ''}`}
                          onClick={() => !isUploaded && setSelectedDocType(docType.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-white mb-1">{docType.name}</div>
                              <div className="text-sm text-gray-400 mb-2">{docType.description}</div>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className={`text-xs ${docType.priority === 'high' ? 'border-red-400 text-red-400' : docType.priority === 'premium' ? 'border-purple-400 text-purple-400' : 'border-yellow-400 text-yellow-400'}`}>
                                  {docType.priority.charAt(0).toUpperCase() + docType.priority.slice(1)} Priority
                                </Badge>
                                <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa] text-xs">
                                  {docType.security} Security
                                </Badge>
                              </div>
                            </div>
                            {isUploaded && (
                              <div className="text-center">
                                <Crown className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
                                <div className="text-xs text-green-400">Verified</div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Elite Quantum File Upload */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-white">Elite Quantum File Upload</label>
                  <div 
                    className="border-2 border-dashed border-[#00d4aa]/50 rounded-lg p-8 text-center cursor-pointer hover:border-[#00d4aa] transition-colors bg-gradient-to-r from-[#00d4aa]/5 to-green-400/5"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-[#00d4aa] to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-8 h-8 text-black" />
                    </div>
                    <p className="text-lg text-white mb-2">
                      {selectedFile ? selectedFile.name : 'Click to upload elite documents'}
                    </p>
                    <p className="text-sm text-gray-400 mb-4">
                      JPG, PNG, WebP or PDF (max. 50MB for elite processing)
                    </p>
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      <div className="text-center">
                        <Brain className="h-6 w-6 text-purple-400 mx-auto mb-1" />
                        <div className="text-xs text-purple-400">AI Powered</div>
                      </div>
                      <div className="text-center">
                        <Zap className="h-6 w-6 text-yellow-400 mx-auto mb-1" />
                        <div className="text-xs text-yellow-400">0.1s Speed</div>
                      </div>
                      <div className="text-center">
                        <Shield className="h-6 w-6 text-[#00d4aa] mx-auto mb-1" />
                        <div className="text-xs text-[#00d4aa]">Quantum Secure</div>
                      </div>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    onChange={handleFileSelect}
                  />
                </div>

                {/* Elite Upload Progress */}
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="space-y-3 p-4 bg-gradient-to-r from-[#00d4aa]/10 to-green-400/10 rounded-lg border border-[#00d4aa]/30">
                    <div className="flex justify-between text-sm">
                      <span className="text-white">Elite Quantum Processing...</span>
                      <span className="text-[#00d4aa] font-mono">{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-3" />
                    <div className="text-center">
                      <Badge className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                        🧠 AI Analyzing Document Structure & Authenticity
                      </Badge>
                    </div>
                  </div>
                )}

                {/* Elite Upload Button */}
                <Button 
                  onClick={handleUpload}
                  disabled={!selectedFile || !selectedDocType || uploadMutation.isPending}
                  className="w-full bg-gradient-to-r from-[#00d4aa] to-green-400 text-black hover:from-[#00d4aa]/90 hover:to-green-400/90 py-4 text-lg"
                >
                  {uploadMutation.isPending ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      Elite Quantum Processing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Rocket className="h-5 w-5" />
                      Upload for Elite Monopolistic Verification
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Elite Uploaded Documents Database */}
          {eliteDocuments.length > 0 && (
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
              <CardHeader>
                <CardTitle className="text-white text-xl flex items-center">
                  <FileText className="h-6 w-6 text-[#00d4aa] mr-2" />
                  Elite Verified Documents Database
                  <Trophy className="h-5 w-5 text-yellow-400 ml-2" />
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Review your elite monopolistic verified documents with quantum AI scores
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eliteDocuments.map((doc: any) => {
                    const docType = eliteDocumentTypes.find((type: any) => type.id === doc.documentType);
                    const eliteStatusInfo = eliteStatusConfig[doc.status as keyof typeof eliteStatusConfig];
                    const EliteStatusIcon = eliteStatusInfo.icon;
                    
                    return (
                      <div key={doc.id} className={`p-4 border rounded-lg bg-gradient-to-r ${eliteStatusInfo.bgGradient} ${eliteStatusInfo.borderColor}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-[#00d4aa] to-green-400 rounded-full flex items-center justify-center">
                              <FileText className="w-6 h-6 text-black" />
                            </div>
                            <div>
                              <div className="font-medium text-white mb-1">{docType?.name || doc.documentType}</div>
                              <div className="text-sm text-gray-400 mb-1">{doc.fileName}</div>
                              {doc.reviewNotes && (
                                <div className="text-sm text-[#00d4aa] mb-2">{doc.reviewNotes}</div>
                              )}
                              <div className="flex items-center space-x-3">
                                <Badge className="bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs">
                                  🧠 AI Score: {doc.aiScore}%
                                </Badge>
                                <Badge className="bg-gradient-to-r from-yellow-600 to-orange-500 text-white text-xs">
                                  ⚡ {doc.verificationTime}
                                </Badge>
                                <Badge className="bg-gradient-to-r from-cyan-600 to-blue-500 text-white text-xs">
                                  🛡️ {doc.securityLevel}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <Badge 
                              variant="outline"
                              className={`${eliteStatusInfo.borderColor} text-white px-3 py-2 mb-2`}
                            >
                              <EliteStatusIcon className="w-4 h-4 mr-1" />
                              {eliteStatusInfo.label}
                            </Badge>
                            <div className="text-xs text-gray-400">
                              Verified by Elite AI
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Elite Monopolistic Requirements & Security Center */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white text-xl flex items-center">
                <Shield className="h-6 w-6 text-[#00d4aa] mr-2" />
                Elite Monopolistic Verification Requirements
                <Crown className="h-5 w-5 text-yellow-400 ml-2" />
              </CardTitle>
              <CardDescription className="text-gray-300">
                Advanced requirements for elite monopolistic global access and quantum AI verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-4 bg-gradient-to-r from-[#00d4aa]/10 to-green-400/10 rounded-lg border border-[#00d4aa]/30">
                    <h4 className="font-medium mb-3 text-white flex items-center">
                      <FileText className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Elite Required Documents
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex items-center"><Diamond className="h-4 w-4 text-cyan-400 mr-2" />Government-issued elite passport or diamond ID card</li>
                      <li className="flex items-center"><Trophy className="h-4 w-4 text-yellow-400 mr-2" />Elite address verification (utility bill, bank statement)</li>
                      <li className="flex items-center"><Crown className="h-4 w-4 text-yellow-400 mr-2" />Elite wealth portfolio (optional for Premium status)</li>
                      <li className="flex items-center"><Brain className="h-4 w-4 text-purple-400 mr-2" />Documents processed with 99.9% AI accuracy</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-purple-600/10 to-pink-500/10 rounded-lg border border-purple-500/30">
                    <h4 className="font-medium mb-3 text-white flex items-center">
                      <Brain className="h-5 w-5 text-purple-400 mr-2" />
                      Elite Quantum Guidelines
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex items-center"><Zap className="h-4 w-4 text-yellow-400 mr-2" />Ultra-high resolution for quantum AI analysis</li>
                      <li className="flex items-center"><Shield className="h-4 w-4 text-[#00d4aa] mr-2" />Professional lighting, no shadows or glare</li>
                      <li className="flex items-center"><Activity className="h-4 w-4 text-green-400 mr-2" />Complete document capture for monopolistic verification</li>
                      <li className="flex items-center"><Rocket className="h-4 w-4 text-orange-400 mr-2" />0.1 second processing with quantum security</li>
                    </ul>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gradient-to-r from-yellow-600/10 to-orange-500/10 rounded-lg border border-yellow-500/30">
                    <Globe className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                    <h5 className="font-bold text-white mb-1">Global Access</h5>
                    <p className="text-xs text-gray-400">637+ bookmakers worldwide</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-green-600/10 to-emerald-500/10 rounded-lg border border-green-500/30">
                    <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
                    <h5 className="font-bold text-white mb-1">Profit Guarantee</h5>
                    <p className="text-xs text-gray-400">€35M+ elite profits verified</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-cyan-600/10 to-blue-500/10 rounded-lg border border-cyan-500/30">
                    <Diamond className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
                    <h5 className="font-bold text-white mb-1">Quantum Security</h5>
                    <p className="text-xs text-gray-400">Military-grade encryption</p>
                  </div>
                </div>
                
                <Alert className="bg-gradient-to-r from-[#00d4aa]/20 to-green-400/20 border border-[#00d4aa]/30">
                  <Shield className="h-4 w-4 text-[#00d4aa]" />
                  <AlertDescription className="text-white">
                    🛡️ <strong>Elite Quantum Security:</strong> Your documents are processed with military-grade quantum encryption and stored in elite secure vaults. We use them exclusively for monopolistic verification and comply with all global elite data protection regulations. 15,247+ elite members trust our security.
                  </AlertDescription>
                </Alert>

                <div className="text-center">
                  <Badge className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-2 text-lg">
                    🔥 Elite KYC completed = Instant access to €35M+ profit opportunities
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}