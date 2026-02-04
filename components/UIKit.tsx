import React from 'react';
import { Menu, Search, Play, ArrowRight, ArrowLeft, ArrowUp, ArrowDown, X, Plus, Minus, Check, Star, Heart, Share2, Download, Upload, Settings, User, Mail, Phone, MapPin, Calendar, Clock, ChevronRight, ChevronLeft, ExternalLink } from 'lucide-react';
import RotatingBadge from './RotatingBadge';
import MarqueeStrip from './MarqueeStrip';

const UIKit: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full px-8 md:px-16 lg:px-[120px] pt-32 pb-24 overflow-y-auto bg-black">
      {/* Page Header */}
      <header className="mb-16">
        <h1 className="text-white text-xl md:text-2xl tracking-[0.2em] uppercase font-normal">
          UI Kit
        </h1>
        <div className="w-12 h-[2px] bg-gray-600 mt-2"></div>
        <p className="text-gray-400 mt-4 max-w-xl">
          Компоненты и элементы дизайн-системы проекта Gleamy
        </p>
      </header>

      {/* Buttons Section */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Buttons</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="space-y-8">
          {/* Primary Filled */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Primary Filled</h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-primary text-black font-medium tracking-wider uppercase hover:bg-primary/90 transition-colors">
                Button
              </button>
              <button className="px-8 py-3 bg-primary text-black font-medium tracking-wider uppercase hover:bg-primary/90 transition-colors flex items-center gap-2">
                <span>With Icon</span>
                <ArrowRight size={18} />
              </button>
              <button className="px-8 py-3 bg-primary/50 text-black/50 font-medium tracking-wider uppercase cursor-not-allowed">
                Disabled
              </button>
            </div>
          </div>

          {/* Outline */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Outline</h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 border border-white text-white font-medium tracking-wider uppercase hover:bg-white hover:text-black transition-colors">
                Button
              </button>
              <button className="px-8 py-3 border border-primary text-primary font-medium tracking-wider uppercase hover:bg-primary hover:text-black transition-colors">
                Primary
              </button>
              <button className="px-8 py-3 border border-gray-600 text-gray-600 font-medium tracking-wider uppercase cursor-not-allowed">
                Disabled
              </button>
            </div>
          </div>

          {/* Ghost */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Ghost</h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 text-white font-medium tracking-wider uppercase hover:text-primary transition-colors">
                Button
              </button>
              <button className="px-8 py-3 text-white font-medium tracking-wider uppercase hover:text-primary transition-colors flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight size={18} />
              </button>
              <button className="px-8 py-3 text-gray-500 font-medium tracking-wider uppercase underline hover:text-white transition-colors">
                Underline
              </button>
            </div>
          </div>

          {/* Icon Buttons */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Icon Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <button className="w-12 h-12 flex items-center justify-center bg-primary text-black hover:bg-primary/90 transition-colors rounded-full">
                <Play size={20} className="ml-0.5" />
              </button>
              <button className="w-12 h-12 flex items-center justify-center border border-white text-white hover:bg-white hover:text-black transition-colors rounded-full">
                <ArrowRight size={20} />
              </button>
              <button className="w-12 h-12 flex items-center justify-center text-white hover:text-primary transition-colors">
                <Search size={22} />
              </button>
              <button className="w-12 h-12 flex items-center justify-center bg-white text-black hover:bg-gray-200 transition-colors rounded-full">
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Cards</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project Card */}
          <article className="group cursor-pointer flex flex-col items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-900 mb-8 shadow-2xl hover:shadow-primary/10 transition-shadow duration-500">
              <img
                alt="Example project"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlHAnaFkDnmrNpVvYBGTPOM8ppSpFxV1ts4FixuV4Sof8ZvXLFdwG3jtG9oKjC1ZCIH-Iymb9H5JHZUZAwBK1ALP87ifl6EBH4WAaRYBhtfXxNh-dMO4ly1ummz1rMIVt95frWXSLoYvdoQ5R2KNoFjBLaivwo8787rDIvd0JnZyJPDzrCaF9DUHceonVdd5A0ce6ZvG1hqLZd_Q4GN_C_qPVyKsITX4c0dk4zxDD2ADg7ElFJWHJOFQV8R6A_pXGmb363-0DN49s"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
            </div>
            <div className="flex flex-col items-center text-center">
              <h3 className="text-white text-2xl md:text-3xl font-normal mb-3 tracking-wide group-hover:text-primary transition-colors">Project Title</h3>
              <div className="flex items-center text-sm font-medium text-gray-400 uppercase tracking-widest">
                <span className="text-primary mr-3 text-lg">•</span>
                <span>Category</span>
              </div>
            </div>
          </article>

          {/* Coming Soon Card */}
          <article className="group cursor-pointer flex flex-col items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-900 mb-8 shadow-2xl hover:shadow-primary/10 transition-shadow duration-500">
              <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center text-gray-500">
                <span className="text-sm tracking-widest uppercase">Coming Soon</span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center">
              <h3 className="text-white text-2xl md:text-3xl font-normal mb-3 tracking-wide group-hover:text-primary transition-colors">Placeholder</h3>
              <div className="flex items-center text-sm font-medium text-gray-400 uppercase tracking-widest">
                <span className="text-primary mr-3 text-lg">•</span>
                <span>Type</span>
              </div>
            </div>
          </article>

          {/* Simple Card */}
          <article className="bg-[#1a1a1a] p-8 border border-gray-800 hover:border-primary/30 transition-colors">
            <h3 className="text-white text-xl font-normal mb-3">Simple Card</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Пример простой карточки с текстовым содержимым и кнопкой действия.
            </p>
            <button className="text-primary text-sm uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2">
              <span>Read More</span>
              <ArrowRight size={14} />
            </button>
          </article>
        </div>
      </section>

      {/* Rotating Badge Section */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Rotating Badge</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="flex flex-wrap gap-12 items-center">
          {/* Large Badge */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Large (96px)</h3>
            <RotatingBadge
              text="GLEAMY • CREATIVE AGENCY • "
              size={96}
              textSize={10}
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-bold text-xl pb-1">
                g
              </div>
            </RotatingBadge>
          </div>

          {/* Medium Badge with Play */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">With Icon (112px)</h3>
            <RotatingBadge
              text="Watch • Our • Video • Watch • Our • Video • "
              size={112}
              textSize={9}
              textTracking="0.25em"
              circleRadius={34}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg shadow-white/20">
                <Play className="w-6 h-6 text-black fill-black ml-1" />
              </div>
            </RotatingBadge>
          </div>

          {/* Small Badge */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Small (64px)</h3>
            <RotatingBadge
              text="SCROLL • DOWN • "
              size={64}
              textSize={7}
              circleRadius={24}
            >
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <ArrowDown className="w-4 h-4 text-black" />
              </div>
            </RotatingBadge>
          </div>
        </div>
      </section>

      {/* Marquee Strip Section */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Marquee Strip</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="space-y-8 -mx-8 md:-mx-16 lg:-mx-[120px]">
          {/* Light Marquee */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4 px-8 md:px-16 lg:px-[120px]">Light Background</h3>
            <div className="w-full h-16 bg-white text-black overflow-hidden flex items-center">
              <MarqueeStrip
                items={["MARKETING", "MOTION", "ANIMATION", "CREATIVE DESIGN", "UI/UX"]}
                separatorColor="text-primary"
                reverse={false}
              />
            </div>
          </div>

          {/* Dark Marquee */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4 px-8 md:px-16 lg:px-[120px]">Dark Background (Reverse)</h3>
            <div className="w-full h-16 bg-[#1a1a1a] text-white overflow-hidden flex items-center border-t border-b border-gray-800">
              <MarqueeStrip
                items={["CREATIVE DESIGN", "UI/UX", "MARKETING", "MOTION", "ANIMATION", "BRANDING"]}
                separatorColor="text-primary"
                reverse={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Icons Section */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Icons</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="space-y-8">
          {/* Navigation Icons */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Navigation</h3>
            <div className="flex flex-wrap gap-6">
              {[
                { Icon: Menu, label: 'Menu' },
                { Icon: X, label: 'Close' },
                { Icon: Search, label: 'Search' },
                { Icon: ArrowRight, label: 'ArrowRight' },
                { Icon: ArrowLeft, label: 'ArrowLeft' },
                { Icon: ArrowUp, label: 'ArrowUp' },
                { Icon: ArrowDown, label: 'ArrowDown' },
                { Icon: ChevronRight, label: 'ChevronRight' },
                { Icon: ChevronLeft, label: 'ChevronLeft' },
                { Icon: ExternalLink, label: 'ExternalLink' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 min-w-[80px]">
                  <div className="w-12 h-12 flex items-center justify-center border border-gray-800 hover:border-primary hover:text-primary transition-colors">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-gray-500 text-xs">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Icons */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Actions</h3>
            <div className="flex flex-wrap gap-6">
              {[
                { Icon: Play, label: 'Play' },
                { Icon: Plus, label: 'Plus' },
                { Icon: Minus, label: 'Minus' },
                { Icon: Check, label: 'Check' },
                { Icon: Download, label: 'Download' },
                { Icon: Upload, label: 'Upload' },
                { Icon: Share2, label: 'Share' },
                { Icon: Settings, label: 'Settings' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 min-w-[80px]">
                  <div className="w-12 h-12 flex items-center justify-center border border-gray-800 hover:border-primary hover:text-primary transition-colors">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-gray-500 text-xs">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social/Contact Icons */}
          <div>
            <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Social & Contact</h3>
            <div className="flex flex-wrap gap-6">
              {[
                { Icon: Star, label: 'Star' },
                { Icon: Heart, label: 'Heart' },
                { Icon: User, label: 'User' },
                { Icon: Mail, label: 'Mail' },
                { Icon: Phone, label: 'Phone' },
                { Icon: MapPin, label: 'MapPin' },
                { Icon: Calendar, label: 'Calendar' },
                { Icon: Clock, label: 'Clock' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 min-w-[80px]">
                  <div className="w-12 h-12 flex items-center justify-center border border-gray-800 hover:border-primary hover:text-primary transition-colors">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-gray-500 text-xs">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typography Preview */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Typography</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="space-y-6">
          <div>
            <span className="text-gray-500 text-xs uppercase tracking-widest">Heading 1</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white">Gleamy Agency</h1>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase tracking-widest">Heading 2</span>
            <h2 className="text-3xl md:text-4xl font-normal tracking-wide text-white">Section Title</h2>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase tracking-widest">Heading 3</span>
            <h3 className="text-xl md:text-2xl tracking-[0.2em] uppercase font-normal text-white">Subsection</h3>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase tracking-widest">Body Text</span>
            <p className="text-gray-400 text-base leading-relaxed max-w-2xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase tracking-widest">Label / Caption</span>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Category Label</p>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase tracking-widest">Accent Color</span>
            <p className="text-primary text-lg">Primary accent: #FCA352</p>
          </div>
        </div>
      </section>

      {/* Colors */}
      <section className="mb-20">
        <h2 className="text-white text-lg tracking-[0.15em] uppercase font-normal mb-2">Colors</h2>
        <div className="w-8 h-[1px] bg-primary mb-8"></div>

        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-black border border-gray-700"></div>
            <span className="text-gray-500 text-xs">Black</span>
            <span className="text-gray-600 text-xs">#000000</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-[#1a1a1a] border border-gray-700"></div>
            <span className="text-gray-500 text-xs">Dark Gray</span>
            <span className="text-gray-600 text-xs">#1A1A1A</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-gray-800 border border-gray-700"></div>
            <span className="text-gray-500 text-xs">Gray 800</span>
            <span className="text-gray-600 text-xs">#1F2937</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-gray-400"></div>
            <span className="text-gray-500 text-xs">Gray 400</span>
            <span className="text-gray-600 text-xs">#9CA3AF</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-white"></div>
            <span className="text-gray-500 text-xs">White</span>
            <span className="text-gray-600 text-xs">#FFFFFF</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-primary"></div>
            <span className="text-gray-500 text-xs">Primary</span>
            <span className="text-gray-600 text-xs">#FCA352</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UIKit;
