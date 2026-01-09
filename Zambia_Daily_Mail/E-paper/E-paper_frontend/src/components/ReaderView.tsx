// src/components/ReaderView.tsx
import React, { useState, useRef, useEffect } from 'react';
import type { PaperEdition } from '../../types';import { ChevronLeft, Maximize2, Minimize2, ZoomIn, ZoomOut, AlertTriangle } from 'lucide-react';

interface ReaderViewProps {
  paper: PaperEdition;
  onExit: () => void;
  isSubscribed?: boolean;
}

const ReaderView: React.FC<ReaderViewProps> = ({ paper, onExit, isSubscribed = true }) => {
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeSection, setActiveSection] = useState(Object.keys(paper.sections || {})[0] || '');
  const [searchQuery, setSearchQuery] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  const sections = Object.keys(paper.sections || {});

  // Fullscreen handling
  useEffect(() => {
    if (isFullscreen) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, [isFullscreen]);

  // Anti-screenshot: keyboard and right-click blocking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        alert('Screenshots are disabled for this content.');
      }
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') e.preventDefault(); // DevTools
      if (e.ctrlKey && e.key.toLowerCase() === 'p') e.preventDefault(); // Print
    };

    const handleContextMenu = (e: MouseEvent) => e.preventDefault();

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleContextMenu);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);

  // Blur content when tab/window not focused
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!contentRef.current) return;
      contentRef.current.style.filter = document.hidden ? 'blur(8px)' : 'none';
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.5));
  const toggleFullscreen = () => setIsFullscreen(prev => !prev);

  const scrollToSection = (section: string) => {
    if (!contentRef.current) return;
    const sectionEl = contentRef.current.querySelector(`#section-${section.replace(/\s+/g, '')}`);
    sectionEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(section);
  };

  // Filter sections by search query
  const filteredSections = sections.filter(s =>
    paper.sections?.[s]?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#2a2a2a] flex flex-col h-screen select-none">
      {/* Top Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#333] z-10">
        <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">
          <button 
            onClick={onExit}
            className="flex items-center text-gray-300 hover:text-white transition-colors"
            aria-label="Exit Reader"
          >
            <ChevronLeft size={20} />
            <span className="ml-1 text-sm font-medium">Exit</span>
          </button>

          {/* Search Bar */}
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search this edition..."
            className="px-3 py-2 rounded-lg text-sm md:w-64 w-full focus:outline-none focus:ring-2 focus:ring-[#00ACEE]"
          />
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-2 flex-wrap mt-2 md:mt-0">
          {filteredSections.map(section => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                activeSection === section ? 'bg-[#00ACEE] text-white' : 'bg-gray-700 text-gray-200 hover:bg-[#00ACEE] hover:text-white'
              }`}
            >
              {section}
            </button>
          ))}
        </div>

        {/* Zoom / Fullscreen Toolbar */}
        <div className="flex items-center gap-2 mt-2 md:mt-0">
          <button 
            className="p-2 text-gray-400 hover:text-white hover:bg-[#333] rounded-lg transition-colors" 
            onClick={handleZoomOut}
            aria-label="Zoom Out"
          >
            <ZoomOut size={20} />
          </button>
          <button 
            className="p-2 text-gray-400 hover:text-white hover:bg-[#333] rounded-lg transition-colors" 
            onClick={handleZoomIn}
            aria-label="Zoom In"
          >
            <ZoomIn size={20} />
          </button>
          <button 
            className="p-2 text-gray-400 hover:text-white hover:bg-[#333] rounded-lg transition-colors" 
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
          </button>
        </div>
      </div>

      {/* Paper Viewer */}
      <div className="flex-1 relative overflow-auto bg-[#2a2a2a] flex items-center justify-center p-4 md:p-8 no-scrollbar">
        {/* DRM Layer */}
        <div className="absolute inset-0 z-20 w-full h-full bg-transparent select-none"></div>

        <div 
          ref={contentRef}
          className="relative shadow-2xl max-w-4xl w-full bg-white flex flex-col pointer-events-none transition-transform duration-300 animate-fade-in"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* Sections */}
          {filteredSections.map(section => (
            <div key={section} id={`section-${section.replace(/\s+/g, '')}`} className="p-8 border-b border-black pointer-events-auto">
              <h2 className="text-3xl md:text-5xl font-black font-serif mb-4">{section}</h2>
              <div className="mb-4">
                {paper.sections?.[section]}
              </div>
            </div>
          ))}

          {/* Watermark Overlay */}
          {!isSubscribed && (
            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none overflow-hidden">
              <div className="transform -rotate-45 text-6xl font-black text-black whitespace-nowrap select-none">
                PREVIEW ONLY - DO NOT DISTRIBUTE
              </div>
            </div>
          )}

          {/* Persistent Anti-Screenshot DRM Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="animate-pulse text-6xl font-black text-white/10 select-none transform -rotate-45 whitespace-nowrap">
              PROTECTED CONTENT
            </div>
          </div>
        </div>
      </div>

      {/* Security Banner */}
      <div className="bg-red-600 text-white text-xs py-1 text-center font-medium flex items-center justify-center space-x-2">
        <AlertTriangle size={12} />
        <span>Protected Content. Do not copy, download or share.</span>
      </div>
    </div>
  );
};

export default ReaderView;
