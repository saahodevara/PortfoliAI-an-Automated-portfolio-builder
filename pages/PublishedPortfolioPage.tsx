import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPublishedPortfolio, type PublishedPortfolio } from '../src/lib/publishPortfolio';
import PortfolioView from '../components/PortfolioView';
import { Loader2, ArrowLeft } from 'lucide-react';

const PublishedPortfolioPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<PublishedPortfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getPublishedPortfolio(id)
      .then(data => {
        if (data) {
          setPortfolio(data);
        } else {
          setError('Portfolio not found.');
        }
      })
      .catch((err) => {
        console.error("Firebase fetch error:", err);
        setError('Failed to load this portfolio.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-500 gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-[#7c3aed]" />
        <p className="font-medium">Loading portfolio...</p>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
        <div className="bg-white p-8 rounded-3xl border border-black/[0.04] shadow-sm max-w-md w-full text-center space-y-4">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-2xl font-bold">!</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900">Oops!</h2>
          <p className="text-gray-500 text-sm pb-4">{error || 'Portfolio not found.'}</p>
          <button
            onClick={() => navigate('/gallery')}
            className="flex items-center justify-center w-full gap-2 px-6 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Showcase
          </button>
        </div>
      </div>
    );
  }

  // Hide Navbar when viewing the portfolio, similar to the original Builder
  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Floating back button to gallery */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/gallery')}
          className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md border border-black/[0.07] text-gray-700 rounded-full text-xs font-bold hover:bg-white hover:text-black hover:shadow-md transition-all duration-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Showcase
        </button>
      </div>

      <PortfolioView
        data={portfolio.content}
        category={portfolio.category === 'business' ? 'Business' : 'Job Search'}
      />
    </div>
  );
};

export default PublishedPortfolioPage;
