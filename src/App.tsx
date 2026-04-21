import { useEffect } from 'react';
import './index.css';
import useLenis from './hooks/useLenis';
import { siteConfig } from './config';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { SearchProvider } from './contexts/SearchContext';
import Hero from './sections/Hero';
import AlbumCube from './sections/AlbumCube';
import ParallaxGallery from './sections/ParallaxGallery';
import TourSchedule from './sections/TourSchedule';
import Footer from './sections/Footer';
import CartDrawer from './components/CartDrawer';

function App() {
  // Initialize Lenis smooth scrolling
  useLenis();

  useEffect(() => {
    // Set page title from config
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }

    // Add viewport meta for better mobile experience
    const metaViewport = document.querySelector('meta[name="viewport"]');
    if (metaViewport) {
      metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
  }, []);

  return (
    <GoogleOAuthProvider clientId="your-google-client-id.apps.googleusercontent.com">
      <AuthProvider>
        <CartProvider>
          <SearchProvider>
            <main className="relative w-full min-h-screen bg-void-black overflow-x-hidden pb-16 lg:pb-0">
              {/* Hero Section - Immersive landing */}
              <Hero />

              {/* Album Cube Section - 3D showcase */}
              <AlbumCube />

              {/* Parallax Gallery Section */}
              <ParallaxGallery />

              {/* Tour Schedule Section */}
              <TourSchedule />

              {/* Footer Section */}
              <Footer />

              {/* Cart Drawer */}
              <CartDrawer />
            </main>
          </SearchProvider>
        </CartProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
