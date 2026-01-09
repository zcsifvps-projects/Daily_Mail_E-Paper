import React, { useState, useEffect, useRef } from 'react';
import type { PaperEdition } from '../../types'; // Adjusted path
import { MOCK_SEARCH_RESULTS } from './constants';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface EHomepageProps {
  onReadClick: (paper: PaperEdition) => void;
}

/* ---------- Newspaper Cover ---------- */
const NewspaperCover: React.FC<{ paper: PaperEdition; className?: string }> = ({ paper, className }) => (
  <div className={`relative group ${className} animate-fade-in`}>
    {/* Stacked paper effect */}
    <div className="absolute inset-0 bg-slate-200 translate-x-2 translate-y-2 rounded-sm shadow-sm" />
    <div className="absolute inset-0 bg-slate-100 translate-x-1 translate-y-1 rounded-sm shadow-sm border border-slate-200" />

    <div className="relative bg-white border border-slate-300 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="border-b-4 border-slate-900 p-4 bg-white">
        <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-primary leading-none">
          Zambia <span className="text-slate-900">Daily</span> Mail 
        </h1>
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-widest">
          <span>{paper.date}</span>
          <span className="bg-slate-900 text-white px-2 py-0.5">K {paper.price}</span>
        </div>
      </div>

      <div className="p-5">
        <span className="text-accent text-xs font-bold uppercase tracking-wider mb-1 block">
          Main Headline
        </span>
        <h2 className="text-2xl font-black leading-tight text-slate-900 line-clamp-3 hover:text-primary transition-colors">
          {paper.headline}
        </h2>

        <div className="relative aspect-[3/4] mt-4 bg-slate-100 border border-slate-200 overflow-hidden">
          <img
            src={paper.thumbnail}
            alt={paper.headline}
            className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </div>
    </div>
  </div>
);

/* ---------- Main Component ---------- */
const EHomepage: React.FC<EHomepageProps> = ({ onReadClick }) => {
  const [selectedPaper, setSelectedPaper] = useState<PaperEdition>(MOCK_SEARCH_RESULTS[0]);
  const [showCalendar, setShowCalendar] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loadingPaper, setLoadingPaper] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
  const firstDayOfMonth = (y: number, m: number) => new Date(y, m, 1).getDay();

  const navigateMonth = (dir: 'prev' | 'next') => {
    const d = new Date(viewDate);
    d.setMonth(dir === 'prev' ? d.getMonth() - 1 : d.getMonth() + 1);
    setViewDate(d);
  };

  const handleDateSelect = (day: number) => {
    const d = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    if (d > new Date()) return;

    setSelectedDate(d);
    setLoadingPaper(true);

    setTimeout(() => {
      const random = MOCK_SEARCH_RESULTS[Math.floor(Math.random() * MOCK_SEARCH_RESULTS.length)];
      setSelectedPaper({
        ...random,
        date: d.toLocaleDateString('en-US', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        })
      });
      setLoadingPaper(false);
      setShowCalendar(false);
    }, 400);
  };

  const renderCalendarDays = () => {
    const y = viewDate.getFullYear();
    const m = viewDate.getMonth();
    const total = daysInMonth(y, m);
    const start = firstDayOfMonth(y, m);
    const today = new Date();

    const cells = [];
    for (let i = 0; i < start; i++) cells.push(<div key={`e-${i}`} />);

    for (let d = 1; d <= total; d++) {
      const curr = new Date(y, m, d);
      const isFuture = curr > today;
      const isSelected = curr.toDateString() === selectedDate.toDateString();

      cells.push(
        <button
          key={d}
          disabled={isFuture}
          onClick={() => handleDateSelect(d)}
          className={`h-9 w-9 rounded-lg text-sm font-semibold transition
            ${isFuture ? 'text-slate-300 cursor-not-allowed' : 'hover:bg-primary/10 text-slate-700'}
            ${isSelected ? 'bg-primary text-white shadow-lg' : ''}
          `}
        >
          {d}
        </button>
      );
    }
    return cells;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header with Brand Gradient */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-pink-600 to-rose-700" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),_transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 text-white text-center animate-fade-in">
          <p className="uppercase tracking-[0.3em] text-xs font-black text-white/80 mb-4">
            Official Digital Edition
          </p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Zambia Daily Mail E-Paper
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium">
            Read today’s paper. Explore past editions. Experience journalism digitally.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Calendar Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm sticky top-6">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                Edition Selected
              </p>
              <div className="flex items-center gap-3 font-black text-slate-900 mb-6">
                <CalendarIcon className="text-primary" size={20} />
                {selectedDate.toDateString()}
              </div>

              <div className="relative" ref={calendarRef}>
                <button
                  onClick={() => setShowCalendar(!showCalendar)}
                  className="w-full bg-primary text-white py-4 rounded-xl font-black shadow-lg hover:opacity-90 transition-all active:scale-95"
                >
                  Choose Date
                </button>

                {showCalendar && (
                  <div className="absolute top-full mt-4 w-80 bg-white rounded-3xl shadow-2xl p-6 z-50 border border-slate-100 animate-fade-in">
                    <div className="flex justify-between items-center mb-4">
                      <button onClick={() => navigateMonth('prev')} className="p-2 hover:bg-slate-100 rounded-full transition">
                        <ChevronLeft size={18} />
                      </button>
                      <span className="font-black text-slate-800">
                        {viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </span>
                      <button onClick={() => navigateMonth('next')} className="p-2 hover:bg-slate-100 rounded-full transition">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['S','M','T','W','T','F','S'].map(d => (
                        <span key={d} className="text-[10px] font-black text-slate-400 mb-2">{d}</span>
                      ))}
                      {renderCalendarDays()}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Paper Display */}
          <div className="lg:col-span-8 xl:col-span-9">
            {loadingPaper ? (
              <div className="h-[600px] flex items-center justify-center bg-slate-100 rounded-3xl border-2 border-dashed border-slate-200">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Fetching Edition...</p>
                </div>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto lg:mx-0">
                <NewspaperCover paper={selectedPaper} />
                <button
                  onClick={() => onReadClick(selectedPaper)}
                  className="w-full mt-8 bg-accent text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:opacity-90 shadow-xl transition-all active:scale-95 group"
                >
                  <BookOpen className="group-hover:scale-110 transition-transform" />
                  READ THIS EDITION
                </button>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default EHomepage;