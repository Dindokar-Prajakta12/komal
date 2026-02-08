import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Heart, Image as ImageIcon, MessageCircle, Home } from 'lucide-react';
import Wishes from './pages/Wishes';
import Quiz from './pages/Quiz';
import Gallery from './pages/Gallery';
import MusicPlayer from './components/MusicPlayer';

function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-pink-100 bg-white/80 backdrop-blur-md md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="mx-auto flex max-w-lg items-center justify-around p-3 md:max-w-4xl">
        <Link to="/" className="flex flex-col items-center text-pink-500 hover:text-pink-700">
          <Home size={24} />
          <span className="text-xs font-medium">Home</span>
        </Link>
        <Link to="/quiz" className="flex flex-col items-center text-pink-500 hover:text-pink-700">
          <MessageCircle size={24} />
          <span className="text-xs font-medium">Q&A</span>
        </Link>
        <Link to="/gallery" className="flex flex-col items-center text-pink-500 hover:text-pink-700">
          <ImageIcon size={24} />
          <span className="text-xs font-medium">Gallery</span>
        </Link>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FFF5F7] pb-20 md:pt-20 md:pb-0">
        <Navbar />
        <MusicPlayer />
        <main className="mx-auto max-w-4xl p-4">
          <Routes>
            <Route path="/" element={<Wishes />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}