import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import HorizontalScroller from "@/components/site/HorizontalScroller";

const MILESTONES = [
  {
    id: "piyush-goyal-x",
    eyebrow: "Ministry of Commerce · Nov 2026",
    title: "Highlighted by Union Minister Piyush Goyal",
    desc: "Union Commerce & Industry Minister Piyush Goyal shared the milestone of Uttar Pradesh's first-ever 63 MT frozen vegetable export consignment from Farrukhabad to Qatar.",
    img: "/media/XPost.png",
    alt: "Union Minister Piyush Goyal post on X announcing 63 MT frozen vegetable export to Qatar",
    link: "https://x.com/PiyushGoyal/status/2125129090487472433",
    linkLabel: "Check out Piyush Goyal's Tweet",
  },
  {
    id: "apeda-dashboard",
    eyebrow: "APEDA · Govt. of India · Nov 2026",
    title: "Featured on the Official APEDA Portal",
    desc: "Virtual flag-off of our 63 metric tonne consignment of frozen green peas and mixed vegetables to Doha, Qatar via Nhava Sheva Port under APEDA Chairman Abhishek Dev.",
    img: "/media/APEDADashboard.png",
    alt: "Official APEDA portal banner featuring the 63 MT frozen vegetable shipment from Farrukhabad to Qatar",
    link: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2340721",
    linkLabel: "Read official PIB (Govt. of India) press release",
  },
  {
    id: "amar-ujala-2025",
    eyebrow: "Amar Ujala · Madhyanchal Ki Shaan 2025",
    title: "Felicitated for Excellence in Frozen Food Manufacturing",
    desc: "Vasudev Agrawal (Shree Laxmi Frozen Foods / Mr. Frozen) honored by Shri Keshav Prasad Maurya, Deputy Chief Minister, Uttar Pradesh.",
    img: "/media/award-news.jpg",
    alt: "Deputy Chief Minister Keshav Prasad Maurya presenting the recognition to Vasudev Agrawal",
    link: "https://www.amarujala.com/photo-gallery/uttar-pradesh/kanpur/madhyanchal-pride-award-ceremony-27-personalities-who-have-risen-to-the-top-through-struggle-were-honored-2025-09-21",
    linkLabel: "Read Amar Ujala coverage",
  },
];

const PRESS_LINKS = [
  {
    name: "The Economic Times",
    url: "https://m.economictimes.com/news/new-updates/piyush-goyal-has-good-news-for-ups-food-processing-industry-as-first-63-tonne-shipment-of-frozen-vegetables-from-farrukhabad-is-dispatched-to-qatar/articleshow/136126177.cms",
  },
  {
    name: "The Tribune",
    url: "https://www.tribuneindia.com/news/business/farrukhabad-ships-first-consignment-of-frozen-vegetables-to-qatar-opening-new-export-opportunities/",
  },
  {
    name: "DD India",
    url: "https://ddindia.co.in/2026/11/apeda-flags-off-first-export-shipment-of-frozen-green-peas-mixed-vegetables-from-farrukhabad-to-qatar/",
  },
  {
    name: "Free Press Journal",
    url: "https://www.freepressjournal.in/business/indias-frozen-green-peas-mixed-vegetables-make-qatar-debut-uttar-pradesh-taps-global-export-opportunities",
  },
  {
    name: "IBTimes India",
    url: "https://www.ibtimes.co.in/india-sends-1st-ever-consignment-frozen-green-peas-mixed-vegetables-qatar-908629",
  },
  {
    name: "Telangana Today",
    url: "https://telanganatoday.com/india-sends-1st-ever-consignment-of-frozen-green-peas-mixed-vegetables-to-qatar",
  },
];

export default function Awards() {
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(0);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? MILESTONES[activeIndex] : null;

  const openLightbox = (index) => setActiveIndex(index);
  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () =>
    setActiveIndex((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length);

  const showNext = () =>
    setActiveIndex((prev) => (prev + 1) % MILESTONES.length);

  // Lock page scroll & enable Escape / Left / Right keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) showNext();
    if (diff < -50) showPrev();
  };

  return (
    <section
      id="recognition"
      data-testid="awards-section"
      className="border-b border-[#DCE6DF] bg-[#FFFFFF]"
    >
      <div className="px-6 md:px-12 lg:px-24 py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="mf-eyebrow">09 — Recognition &amp; Milestones</p>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.05] text-[#0F1A12]">
            Recognised by leaders, trusted by industry.
          </h2>
        </div>

        {/* Horizontal Gallery — Fixed Height, Natural Image Width */}
        <HorizontalScroller gap="gap-6">
          {MILESTONES.map((item, index) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-min min-w-[280px] border border-[#DCE6DF] bg-[#FDFDF9] flex flex-col overflow-hidden"
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`View ${item.title} full size`}
                className="relative group block bg-[#F4F6F1] border-b border-[#DCE6DF] overflow-hidden cursor-zoom-in text-left focus:outline-none"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  className="h-[300px] sm:h-[380px] md:h-[480px] w-auto max-w-none block transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-black/65 backdrop-blur-sm text-white px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  Expand
                </span>
              </button>

              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#475E4D]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-[#0F1A12] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475E4D] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#1E5631] hover:text-[#0F1A12] transition-colors"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </HorizontalScroller>

        {/* Quiet Press Strip */}
        <div className="mt-12 pt-8 border-t border-[#DCE6DF]">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#475E4D] mb-4">
            Covered by 18+ national &amp; trade publications
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {PRESS_LINKS.map((press) => (
              <a
                key={press.name}
                href={press.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-heading font-medium text-[#0F1A12] hover:text-[#1E5631] transition-colors"
              >
                {press.name}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#475E4D]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar: Counter + Close */}
          <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between z-20 pointer-events-none">
            <span className="font-mono text-xs tracking-[0.2em] text-white/80 bg-black/50 px-3 py-1.5 rounded-full">
              {activeIndex + 1} / {MILESTONES.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close fullscreen view"
              className="pointer-events-auto rounded-full bg-black/60 hover:bg-white/20 text-white p-2.5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/60 hover:bg-white/20 text-white p-3 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[92vw] max-h-[85vh] flex items-center justify-center"
          >
            <img
              src={activeItem.img}
              alt={activeItem.alt}
              className="max-h-[80vh] max-w-[90vw] w-auto h-auto object-contain rounded shadow-2xl"
            />
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/60 hover:bg-white/20 text-white p-3 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Bottom Translucent Black Overlay with White Text & Link */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 left-0 right-0 z-20 bg-black/75 backdrop-blur-md border-t border-white/15 text-white px-6 py-4 sm:px-10 sm:py-5"
          >
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
                  {activeItem.eyebrow}
                </p>
                <p className="mt-1 font-heading text-base sm:text-lg font-semibold text-white">
                  {activeItem.title}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-white/80 line-clamp-2">
                  {activeItem.desc}
                </p>
              </div>

              {activeItem.link && (
                <a
                  href={activeItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/25 text-white px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] transition-colors w-fit"
                >
                  {activeItem.linkLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}