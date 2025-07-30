export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 text-[#00d4aa]">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-gray-300 mb-8">The page you're looking for doesn't exist.</p>
        <a 
          href="/" 
          className="bg-[#00d4aa] hover:bg-[#00c199] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
}