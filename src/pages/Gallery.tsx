import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryData, GalleryProject } from '../data';
import { fetchPublishedProjects } from '../lib/supabase';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { X, ChevronLeft, ChevronRight, Lock } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [cloudProjects, setCloudProjects] = useState<GalleryProject[]>([]);
  const [isLoadingCloud, setIsLoadingCloud] = useState(false);
  const sessionOpenedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoadingCloud(true);
    fetchPublishedProjects()
      .then((projects) => {
        if (isMounted && projects.length > 0) {
          setCloudProjects(projects);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch cloud gallery projects:', err);
      })
      .finally(() => {
        if (isMounted) setIsLoadingCloud(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Merge dynamic projects from Supabase with existing static projects (deduplicated by ID)
  const combinedData = useMemo(() => {
    if (cloudProjects.length === 0) return galleryData;
    const cloudIds = new Set(cloudProjects.map(p => String(p.id)));
    const uniqueStatic = galleryData.filter(p => !cloudIds.has(String(p.id)));
    // Place newly uploaded cloud projects first
    return [...cloudProjects, ...uniqueStatic];
  }, [cloudProjects]);

  const categoryOrder: Record<string, number> = {
    'Roof Restoration': 1,
    'Roofing': 1,
    'Waterproofing & Restoration': 2,
    'Painting & Restoration': 3,
    'Painting and Restoration': 3,
    'Painting': 3,
    'Epoxy & Flooring': 4,
    'Property Finishing & Renovation': 5,
    'Property Finishing and Renovation': 5,
    'Plumbing & Bathroom Restoration': 6,
    'Plumbing and Bathroom Restoration': 6,
    'Paving': 7,
    'Paving & Concrete Work': 7,
    'Paving and Concrete Work': 7,
  };

  const categories = useMemo(() => [
    'All',
    ...Array.from(new Set(combinedData.map(item => item.category)))
      .sort((a: string, b: string) => (categoryOrder[a] || 99) - (categoryOrder[b] || 99))
  ], [combinedData]);
  
  // Sort items: Group by category (if 'All'), then put 'single' before 'sequence'
  const filteredData = useMemo(() => {
    return combinedData
      .filter(item => filter === 'All' || item.category === filter)
      .sort((a, b) => {
        if (filter === 'All' && a.category !== b.category) {
          return (categoryOrder[a.category] || 99) - (categoryOrder[b.category] || 99);
        }
        if (a.type !== b.type) {
          return a.type === 'single' ? -1 : 1;
        }
        return 0;
      });
  }, [combinedData, filter]);

  // Derive active modal project from URL search param (?project=<id>) so browser/Android Back closes it
  const selectedProjectId = searchParams.get('project');
  const selectedProject = useMemo(() => {
    if (!selectedProjectId) return null;
    return combinedData.find(item => String(item.id) === selectedProjectId) || null;
  }, [combinedData, selectedProjectId]);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedProjectId]);

  // Lock body scroll only while modal is open and ALWAYS restore on unmount (e.g. Back navigation)
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const openModal = (project: GalleryProject) => {
    sessionOpenedRef.current = true;
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('project', String(project.id));
    setSearchParams(nextParams, {
      replace: false,
      state: { modalOpenedFromGallery: true },
    });
  };

  const closeModal = useCallback(() => {
    const locState = location.state as { modalOpenedFromGallery?: boolean } | null;
    if (sessionOpenedRef.current && locState?.modalOpenedFromGallery && window.history.length > 1) {
      navigate(-1);
    } else {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('project');
      setSearchParams(nextParams, { replace: true });
    }
  }, [location.state, navigate, searchParams, setSearchParams]);

  // Keyboard navigation inside lightbox modal
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowRight') {
        setCurrentImageIndex(prev => (prev < selectedProject.images.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        setCurrentImageIndex(prev => (prev > 0 ? prev - 1 : prev));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, closeModal]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject && currentImageIndex < selectedProject.images.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject && currentImageIndex > 0) {
      setCurrentImageIndex(prev => prev - 1);
    }
  };

  return (
    <div className="pt-20 min-h-screen flex flex-col">
      <SEO 
        title="Project Gallery | Liquid Rubber Tech Past Work in Eswatini" 
        description="View our portfolio of completed projects in Eswatini. See the quality of our waterproofing, roofing, painting, and construction work."
        url="https://liquidrubbertech.co.za/gallery"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Project Gallery - Liquid Rubber Tech",
            "url": "https://liquidrubbertech.co.za/gallery",
            "description": "View our portfolio of completed projects in Eswatini. See the quality of our waterproofing, roofing, painting, and construction work.",
            "provider": {
              "@type": "HomeAndConstructionBusiness",
              "name": "Liquid Rubber Tech Investments",
              "url": "https://liquidrubbertech.co.za/"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://liquidrubbertech.co.za/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Featured Work",
                "item": "https://liquidrubbertech.co.za/gallery"
              }
            ]
          }
        ]}
      />

      <section className="py-14 sm:py-20 md:py-24 relative flex-grow overflow-x-clip">
        <div className="absolute top-1/4 left-1/4 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-brand-green/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-14 md:mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl md:text-6xl font-display font-bold mb-4 sm:mb-6"
            >
              Featured <span className="text-gradient">Work</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg"
            >
              Take a look at some of our recent projects. See our process from start to finish, showcasing our premium finishes and robust construction standards.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-5 sm:mt-6 flex justify-center"
            >
              <Link
                to="/admin/gallery"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-green/40 text-xs font-semibold text-gray-300 hover:text-white transition-all shadow-sm group"
              >
                <Lock className="w-3.5 h-3.5 text-brand-green group-hover:scale-110 transition-transform shrink-0" />
                <span>Gallery Admin Portal &bull; Upload & Manage Projects &rarr;</span>
              </Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5 mb-8 sm:mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 min-h-[40px] rounded-full font-bold text-xs sm:text-sm transition-all duration-300 ${
                  filter === category
                    ? 'bg-brand-green text-black'
                    : 'glass-panel text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredData.map((item) => {
                const coverImage = item.images.find(img => img.stage === 'After') 
                  || item.images.find(img => img.stage === 'Combined') 
                  || item.images[item.images.length - 1] 
                  || item.images[0];
                const displayTitle = item.title?.trim() || item.category;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    key={item.id}
                    onClick={() => openModal(item)}
                    className="group relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden glass-panel cursor-pointer"
                  >
                    {coverImage && (
                      <img 
                        src={coverImage.url} 
                        alt={`${displayTitle} - ${item.category}`} 
                        loading="lazy" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/25 to-transparent opacity-70 group-hover:opacity-85 transition-opacity"></div>
                    
                    <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                      <p className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase mb-1">{item.category}</p>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 line-clamp-2">{displayTitle}</h3>
                      {item.type === 'sequence' && (
                        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white">
                          View Progress ({item.images.length} Images)
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal with Slider */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6 md:p-8"
            onClick={closeModal}
          >
            <button 
              type="button"
              onClick={closeModal}
              aria-label="Close project preview"
              className="absolute top-3 right-3 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-black/70 border border-white/20 hover:bg-brand-green rounded-full text-white hover:text-black transition-colors z-50"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div 
              className="w-full max-w-5xl bg-brand-dark border border-white/10 rounded-2xl overflow-y-auto overflow-x-hidden max-h-[90dvh] md:max-h-[82dvh] flex flex-col md:flex-row shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              {/* Image Slider Area */}
              <div className="relative w-full md:w-2/3 h-[38vh] min-h-[240px] sm:h-[46vh] md:h-[70vh] bg-black flex items-center justify-center group shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    src={selectedProject.images[currentImageIndex]?.url}
                    alt={`${selectedProject.title || selectedProject.category} - ${selectedProject.images[currentImageIndex]?.stage}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </AnimatePresence>

                {/* Stage Badge on Image */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-green text-black text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full shadow-lg z-10">
                  {selectedProject.images[currentImageIndex]?.stage}
                </div>

                {/* Slider Controls */}
                {selectedProject.images.length > 1 && (
                  <>
                    <button 
                      type="button"
                      onClick={prevImage}
                      disabled={currentImageIndex === 0}
                      aria-label="Previous image"
                      className={`absolute left-2 sm:left-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all ${currentImageIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:bg-brand-green hover:text-black'}`}
                    >
                      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    <button 
                      type="button"
                      onClick={nextImage}
                      disabled={currentImageIndex === selectedProject.images.length - 1}
                      aria-label="Next image"
                      className={`absolute right-2 sm:right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all ${currentImageIndex === selectedProject.images.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:bg-brand-green hover:text-black'}`}
                    >
                      <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    
                    {/* Indicators */}
                    <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedProject.images.map((_, idx) => (
                        <div 
                          key={idx} 
                          className={`h-2 rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-brand-green w-6' : 'bg-white/50 w-2'}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Project Info Area */}
              <div className="w-full md:w-1/3 p-5 sm:p-6 md:p-8 flex flex-col">
                <p className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase mb-1.5 sm:mb-2">{selectedProject.category}</p>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white mb-4 sm:mb-6">
                  {selectedProject.title?.trim() || selectedProject.category}
                </h2>
                
                {selectedProject.type === 'sequence' && (
                  <div className="flex-grow">
                    <p className="text-gray-400 text-xs sm:text-sm mb-3">Project Progression:</p>
                    <div className="flex flex-col gap-2.5 sm:gap-3">
                      {selectedProject.images.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCurrentImageIndex(idx)}
                          aria-label={`View ${img.stage} phase of ${selectedProject.title || selectedProject.category}`}
                          className={`flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl border text-left transition-all ${currentImageIndex === idx ? 'border-brand-green bg-brand-green/10' : 'border-white/10 hover:bg-white/5'}`}
                        >
                          <div className={`w-10 h-10 rounded-lg overflow-hidden shrink-0 ${currentImageIndex === idx ? 'ring-2 ring-brand-green ring-offset-2 ring-offset-brand-dark' : ''}`}>
                            <img src={img.url} className="w-full h-full object-cover" alt={`${selectedProject.title || selectedProject.category} - ${img.stage} phase thumbnail`} />
                          </div>
                          <span className={`font-bold text-sm ${currentImageIndex === idx ? 'text-brand-green' : 'text-gray-300'}`}>
                            {img.stage} Phase
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10">
                  <a 
                    href={`https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20am%20interested%20in%20a%20project%20similar%20to%20your%20${encodeURIComponent(selectedProject.title?.trim() || selectedProject.category)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3.5 sm:py-4 px-4 text-center rounded-xl bg-brand-blue text-black font-bold text-sm sm:text-base hover:bg-white transition-colors"
                  >
                    Enquire About Similar Project
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}