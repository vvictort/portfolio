import React, { useState } from "react";
import { motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../utils";

interface PhotoGroup {
  id: string;
  title: string;
  location: string;
  coordinates: string;
  date: string;
  images: string[];
  altitude?: string;
  dish?: string;
}

interface PhotoGalleryProps {
  photos: PhotoGroup[];
  type: "outdoor" | "food";
}

interface PhotoCardProps {
  photo: PhotoGroup;
  type: "outdoor" | "food";
  itemVars: {
    hidden: { opacity: number; y: number };
    show: { opacity: number; y: number; transition: { duration: number } };
  };
}

function PhotoCard({ photo, type, itemVars }: PhotoCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalImages = photo.images.length;
  const activeImage = photo.images[activeIndex];
  const hasPlaceholder = !activeImage || activeImage.includes("placeholder");

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? totalImages - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === totalImages - 1 ? 0 : current + 1));
  };

  return (
    <motion.div
      variants={itemVars}
      className="group relative bg-[#0a0a0a] border border-white/5 rounded-sm overflow-hidden hover:border-primary/30 transition-all duration-500 flex flex-col transform-gpu backface-hidden">

      <div className="relative aspect-4/5 overflow-hidden">
        {hasPlaceholder ? (
          <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center gap-4 group-hover:bg-zinc-800 transition-colors duration-500">
            <Camera className="w-12 h-12 text-zinc-700" />
            <span className="font-mono text-xs text-zinc-400 tracking-widest">NO SIGNAL</span>
          </div>
        ) : (
          <motion.div
            animate={{ x: `-${activeIndex * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex h-full">
            {photo.images.map((image, index) => (
              <div key={image} className="relative h-full min-w-full overflow-hidden">
                <img
                  src={image}
                  alt={`${photo.title} ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                  fetchPriority={index === activeIndex ? "high" : "low"}
                />
              </div>
            ))}
          </motion.div>
        )}


        {totalImages > 1 && (
          <>
            <div className="absolute top-6 right-6 flex h-5 min-w-[2.25rem] items-center justify-center px-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-sm">
              <span className="font-mono text-xs leading-none text-primary tabular-nums">{`${activeIndex + 1}/${totalImages}`}</span>
            </div>

            <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={goToPrevious}
                className="pointer-events-auto w-11 h-11 rounded-sm border border-white/10 bg-black/45 text-white/80 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={goToNext}
                className="pointer-events-auto w-11 h-11 rounded-sm border border-white/10 bg-black/45 text-white/80 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-0.5 px-1 rounded-sm bg-black/45 border border-white/10 backdrop-blur-sm">
              {photo.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`Go to photo ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex}
                  className="group/dot w-6 h-6 flex items-center justify-center">
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-colors",
                      index === activeIndex ? "bg-primary" : "bg-white/25 group-hover/dot:bg-white/50",
                    )}
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-5 flex flex-col gap-4 border-t border-white/10">
        <h4 className="text-white text-lg font-semibold tracking-tight text-balance">{photo.title}</h4>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div className="min-w-0">
            <dt className="font-mono text-xs uppercase tracking-widest text-zinc-400">Location</dt>
            <dd className="text-zinc-200 mt-0.5">{photo.location}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-zinc-400">Date</dt>
            <dd className="text-zinc-200 mt-0.5 font-mono tabular-nums">{photo.date}</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-mono text-xs uppercase tracking-widest text-zinc-400">{type === "outdoor" ? "Altitude" : "Dish"}</dt>
            <dd className="text-zinc-200 mt-0.5">{type === "outdoor" ? photo.altitude : photo.dish}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-zinc-400">Coordinates</dt>
            <dd className="text-zinc-200 mt-0.5 font-mono tabular-nums">{photo.coordinates}</dd>
          </div>
        </dl>
      </div>
    </motion.div>
  );
}

export function PhotoGallery({ photos, type }: PhotoGalleryProps) {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={containerVars}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} type={type} itemVars={itemVars} />
      ))}
    </motion.div>
  );
}
