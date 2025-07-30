export default function DebugSimpleTest() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Debug Simple Test</h1>
        <p className="text-gray-300">This is a simple debug test page.</p>
        <div className="mt-8 space-y-2">
          <p>Status: <span className="text-green-400">Working</span></p>
          <p>Environment: Development</p>
          <p>Component: Loaded successfully</p>
        </div>
      </div>
    </div>
  );
}