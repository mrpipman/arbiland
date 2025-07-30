import { Link } from 'wouter'
import { Button } from '@/components/ui/button'
import { AlertCircle, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
      <div className="text-center">
        <AlertCircle className="h-24 w-24 text-[#00d4aa] mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
        <Link href="/">
          <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
            <Home className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}