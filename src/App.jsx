import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import components and pages
import Header from './components/Header';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

import Home from './pages/Home';
const Works = lazy(() => import('./pages/Works'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Agencies = lazy(() => import('./pages/Agencies'));
const AdminOutreach = lazy(() => import('./pages/AdminOutreach'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPostDetail = lazy(() => import('./pages/BlogPostDetail'));
const Editor = lazy(() => import('./pages/Editor'));
const Plan = lazy(() => import('./pages/Plan'));
const Unsubscribe = lazy(() => import('./pages/Unsubscribe'));
const LawsPage = lazy(() => import('./pages/LawsPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
import { projects } from './data/projects';
import { posts } from './data/posts';
const AIChatWidget = lazy(() => import('./components/AIChatWidget'));
import { trackPageview } from './lib/analytics';
import { applySeoForRoute, findProject, findPost } from './lib/seo';
import ProjectModal from './components/ProjectModal';

const ease = [0.16, 1, 0.3, 1];

function App() {
  const [route, setRoute] = useState(window.location.pathname + window.location.search);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  // 1. Mobile viewport detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 2. Path router change listener
  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname + window.location.search);
      window.scrollTo(0, 0); // Scroll to top on navigation
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path) => {
    window.history.pushState({}, '', path);
    setRoute(path);
    window.scrollTo(0, 0);
  };

  // 3. Per-route SEO and social metadata
  useEffect(() => {
    const mainRoute = route.split('?')[0];
    applySeoForRoute(mainRoute, projects, posts);
    trackPageview(mainRoute);
  }, [route]);





  const mainRoute = route.split('?')[0].replace(/\/+$/, '') || '/';
  const isLawsRoute = mainRoute === '/laws' || mainRoute === '/en/laws';

  const renderActivePage = () => {
    if (mainRoute === '/laws') {
      return <LawsPage lang="ml" setRoute={handleNavigate} setIsModalOpen={setIsModalOpen} />;
    } else if (mainRoute === '/en/laws') {
      return <LawsPage lang="en" setRoute={handleNavigate} setIsModalOpen={setIsModalOpen} />;
    } else if (mainRoute === '/works') {
      return <Works setIsModalOpen={setIsModalOpen} currentRoute={route} setRoute={handleNavigate} />;
    } else if (mainRoute.startsWith('/works/') || mainRoute.startsWith('/project/')) {
      const slug = mainRoute.startsWith('/works/') ? mainRoute.substring(7) : mainRoute.substring(9);
      const project = findProject(projects, slug);
      if (project) {
        return (
          <ProjectDetail 
            project={project} 
            setRoute={handleNavigate} 
            setIsModalOpen={setIsModalOpen} 
          />
        );
      }
      return <NotFound setRoute={handleNavigate} />;
    } else if (mainRoute === '/blog') {
      return <Blog setRoute={handleNavigate} />;
    } else if (mainRoute.startsWith('/blog/')) {
      const post = findPost(posts, mainRoute.substring(6));
      if (post) {
        return (
          <BlogPostDetail 
            post={post} 
            setRoute={handleNavigate} 
            setIsModalOpen={setIsModalOpen} 
          />
        );
      }
      return <NotFound setRoute={handleNavigate} />;
    } else if (mainRoute === '/editor' || mainRoute === '/video-editor') {
      return <Editor setIsModalOpen={setIsModalOpen} />;
    } else if (mainRoute === '/plan' || mainRoute === '/admin/plan') {
      return <Plan setRoute={handleNavigate} />;
    } else if (mainRoute === '/unsubscribe') {
      return <Unsubscribe setRoute={handleNavigate} />;
    }
    switch (mainRoute) {
      case '/about':
        return <About />;
      case '/agencies':
      case '/white-label':
        return <Agencies setIsModalOpen={setIsModalOpen} setRoute={handleNavigate} />;
      case '/admin/outreach':
      case '/outreach':
        return <AdminOutreach setRoute={handleNavigate} />;
      case '/contact':
        return <Contact />;
      case '/':
        return <Home setIsModalOpen={setIsModalOpen} setRoute={handleNavigate} isMobile={isMobile} />;
      default:
        return <NotFound setRoute={handleNavigate} />;
    }
  };

  return (
    <div className={`relative min-h-screen ${isLawsRoute ? 'bg-[#F7F5EE] text-[#171717]' : 'bg-paper text-ink has-custom-cursor'} overflow-x-clip font-sans selection:bg-jelly/20 selection:text-ink ${isModalOpen ? 'overflow-hidden' : ''}`}>
      
      {!isLawsRoute && <CustomCursor />}

      {/* Dynamic Navigation Header (hidden on /laws playbook which has its own minimal bar) */}
      {!isLawsRoute && (
        <Header 
          currentRoute={mainRoute} 
          setRoute={handleNavigate} 
          setIsModalOpen={setIsModalOpen} 
        />
      )}

      {/* Page Content Switcher with Cross-Fade Transitions */}
      <main
        className="w-full relative"
        aria-label={(() => {
          if (mainRoute === '/laws') return '11 Laws of Marketing — Malayalam Guide';
          if (mainRoute === '/en/laws') return '11 Laws of Marketing — English Guide';
          if (mainRoute === '/works') return 'Portfolio and case studies';
          if (mainRoute === '/about') return 'About Jellycut Studios';
          if (mainRoute === '/contact') return 'Start a project with Jellycut Studios';
          return 'Jellycut Studios home';
        })()}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={mainRoute}
            initial={{ opacity: 0, y: isLawsRoute ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: isLawsRoute ? 0 : -10 }}
            transition={{ duration: isLawsRoute ? 0.2 : 0.35, ease }}
            className="w-full"
          >
            <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-6 h-6 border-2 border-jelly border-t-transparent rounded-full animate-spin" /></div>}>
              {renderActivePage()}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer (simplified without double CTA on /laws playbook) */}
      <Footer 
        setIsModalOpen={setIsModalOpen}
        hideCTA={isLawsRoute}
      />



      {/* ── PROJECT INQUIRY MODAL ── */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isMobile={isMobile}
      />

      {!isLawsRoute && (
        <Suspense fallback={null}>
          <AIChatWidget />
        </Suspense>
      )}
    </div>
  );
}

export default App;
