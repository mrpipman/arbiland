import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Upload, FileText, Shield, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

const documentTypes = [
  { id: 'passport', name: 'Passport', description: 'Government-issued passport' },
  { id: 'id_card', name: 'ID Card', description: 'National identity card' },
  { id: 'drivers_license', name: 'Driver\'s License', description: 'Valid driver\'s license' },
  { id: 'utility_bill', name: 'Utility Bill', description: 'Recent utility bill for address verification' },
  { id: 'bank_statement', name: 'Bank Statement', description: 'Recent bank statement' },
];

const statusConfig = {
  'not_started': { color: 'gray', icon: Clock, label: 'Not Started' },
  'pending': { color: 'yellow', icon: Clock, label: 'Under Review' },
  'approved': { color: 'green', icon: CheckCircle, label: 'Approved' },
  'rejected': { color: 'red', icon: AlertCircle, label: 'Rejected' },
  'expired': { color: 'orange', icon: AlertCircle, label: 'Expired' },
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

  // Mock KYC documents data
  const documents = [
    {
      id: 1,
      documentType: 'passport',
      fileName: 'passport_scan.pdf',
      status: 'approved',
      reviewNotes: '',
      createdAt: new Date().toISOString()
    }
  ];

  // Upload document mutation
  const uploadMutation = useMutation({
    mutationFn: async ({ file, documentType }: { file: File; documentType: string }) => {
      // Simulate file upload to cloud storage
      const documentUrl = `https://storage.taskflow.app/kyc/${user?.id}/${Date.now()}_${file.name}`;
      
      const response = await apiRequest('POST', '/api/kyc/upload', {
        documentType,
        documentUrl,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Document Uploaded",
        description: "Your document has been uploaded successfully and is under review.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/kyc/documents'] });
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

  const getKYCCompletionProgress = () => {
    const requiredDocs = ['passport', 'utility_bill'];
    const uploadedDocs = documents.filter((doc: any) => 
      requiredDocs.includes(doc.documentType) && doc.status !== 'rejected'
    );
    
    return Math.round((uploadedDocs.length / requiredDocs.length) * 100);
  };

  const kycStatus = user?.kycStatus || 'approved'; // Default to approved for demo
  const statusInfo = statusConfig[kycStatus as keyof typeof statusConfig];
  const StatusIcon = statusInfo.icon;
  const completionProgress = getKYCCompletionProgress();

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Shield className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Identity Verification (KYC)</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Complete your identity verification to unlock all platform features
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

        {/* KYC Status Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-white text-xl">
                  <Shield className="w-5 h-5 text-[#00d4aa]" />
                  Verification Status
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Current status of your identity verification
                </CardDescription>
              </div>
              <Badge 
                variant={statusInfo.color === 'green' ? 'default' : 'secondary'}
                className={`
                  ${statusInfo.color === 'green' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : ''}
                  ${statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : ''}
                  ${statusInfo.color === 'red' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : ''}
                  ${statusInfo.color === 'gray' ? 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200' : ''}
                `}
              >
                <StatusIcon className="w-4 h-4 mr-1" />
                {statusInfo.label}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">Completion Progress</span>
                  <span className="text-white font-mono">{completionProgress}%</span>
                </div>
                <Progress value={completionProgress} className="h-2 bg-white/10" />
              </div>
              
              {kycStatus === 'approved' && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your identity has been successfully verified. You now have access to all platform features.
                  </AlertDescription>
                </Alert>
              )}
              
              {kycStatus === 'rejected' && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your verification was rejected. Please upload new documents or contact support.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Document Upload Section */}
        {kycStatus !== 'approved' && (
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <CardTitle className="text-white text-xl">Upload Documents</CardTitle>
              <CardDescription className="text-gray-300">
                Upload required documents for identity verification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Document Type Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">Document Type</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {documentTypes.map((docType) => {
                    const isUploaded = documents.some((doc: any) => 
                      doc.documentType === docType.id && doc.status !== 'rejected'
                    );
                    
                    return (
                      <div 
                        key={docType.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedDocType === docType.id 
                            ? 'border-primary bg-primary/5' 
                            : 'border-gray-200 hover:border-gray-300'
                        } ${isUploaded ? 'opacity-50' : ''}`}
                        onClick={() => !isUploaded && setSelectedDocType(docType.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{docType.name}</div>
                            <div className="text-sm text-gray-500">{docType.description}</div>
                          </div>
                          {isUploaded && (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium mb-2">Select File</label>
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    JPG, PNG, WebP or PDF (max. 10MB)
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={handleFileSelect}
                />
              </div>

              {/* Upload Progress */}
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-2" />
                </div>
              )}

              {/* Upload Button */}
              <Button 
                onClick={handleUpload}
                disabled={!selectedFile || !selectedDocType || uploadMutation.isPending}
                className="w-full"
              >
                {uploadMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Uploading...
                  </div>
                ) : (
                  'Upload Document'
                )}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Uploaded Documents */}
        {documents.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Uploaded Documents</CardTitle>
              <CardDescription>
                Review the status of your uploaded documents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc: any) => {
                  const docType = documentTypes.find(type => type.id === doc.documentType);
                  const statusInfo = statusConfig[doc.status as keyof typeof statusConfig];
                  const StatusIcon = statusInfo.icon;
                  
                  return (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-400" />
                        <div>
                          <div className="font-medium">{docType?.name || doc.documentType}</div>
                          <div className="text-sm text-gray-500">{doc.fileName}</div>
                          {doc.reviewNotes && (
                            <div className="text-sm text-red-600 mt-1">{doc.reviewNotes}</div>
                          )}
                        </div>
                      </div>
                      <Badge 
                        variant={statusInfo.color === 'green' ? 'default' : 'secondary'}
                        className={`
                          ${statusInfo.color === 'green' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : ''}
                          ${statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : ''}
                          ${statusInfo.color === 'red' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : ''}
                        `}
                      >
                        <StatusIcon className="w-4 h-4 mr-1" />
                        {statusInfo.label}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Requirements Info */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-xl">Verification Requirements</CardTitle>
            <CardDescription className="text-gray-300">
              What you need to complete identity verification
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2 text-white">Required Documents</h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    <li>• Government-issued photo ID (passport, ID card, or driver's license)</li>
                    <li>• Proof of address (utility bill, bank statement, or lease agreement)</li>
                    <li>• Documents must be recent (within 3 months for address proof)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-white">Photo Guidelines</h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    <li>• Ensure all text is clearly readable</li>
                    <li>• Avoid shadows, glare, or blurred images</li>
                    <li>• Capture the entire document within the frame</li>
                    <li>• Use good lighting and high resolution</li>
                  </ul>
                </div>
              </div>
              
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Your documents are encrypted and stored securely. We only use them for verification purposes and comply with all data protection regulations.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}