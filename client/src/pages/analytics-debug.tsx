function Analytics() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-4">Analytics Dashboard - DEBUG</h1>
        <p className="text-green-400 text-xl">This page is working in debug mode!</p>
        <div className="mt-6 bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Debug Information</h2>
          <p className="text-gray-300">Component loaded successfully</p>
          <p className="text-gray-300">React rendering working</p>
          <p className="text-gray-300">CSS classes applied</p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;