"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Grid2x2, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/properties";

interface PropertyGalleryProps {
  photos: GalleryPhoto[];
  title: string;
}

/** Galeria em mosaico estilo Airbnb (1 grande + 4 laterais) com lightbox interativo completo. */
export function PropertyGallery({ photos, title }: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const mainPhoto = photos[0];
  const sidePhotos = photos.slice(1, 5);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, photos.length]);

  function openAt(index: number) {
    setActiveIndex(index);
    setLightboxOpen(true);
  }

  return (
    <>
      {/* Desktop Mosaic (1 principal 60% + 4 secundarias 2x2) */}
      <div className="relative hidden overflow-hidden rounded-[16px] md:grid md:h-[440px] md:grid-cols-4 md:grid-rows-2 md:gap-2 lg:h-[480px]">
        <button
          type="button"
          onClick={() => openAt(0)}
          aria-label={`Ampliar foto principal de ${title}`}
          className="group relative col-span-2 row-span-2 cursor-pointer overflow-hidden bg-[var(--color-bg-subtle)] text-left"
        >
          <img
            src={mainPhoto.src}
            alt={mainPhoto.alt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-3 left-3 rounded-[8px] bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] backdrop-blur-sm">
            {mainPhoto.roomLabel}
          </span>
        </button>

        {sidePhotos.map((photo, idx) => (
          <button
            key={`${photo.src}-${idx}`}
            type="button"
            onClick={() => openAt(idx + 1)}
            aria-label={`Ampliar foto: ${photo.roomLabel}`}
            className="group relative cursor-pointer overflow-hidden bg-[var(--color-bg-subtle)] text-left"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute top-3 left-3 rounded-[8px] bg-white/90 px-2 py-1 text-[11px] font-semibold text-[var(--color-text-primary)] backdrop-blur-sm">
              {photo.roomLabel}
            </span>
          </button>
        ))}

        <button
          type="button"
          onClick={() => openAt(0)}
          className="absolute bottom-4 right-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--color-border-strong)] bg-white/95 px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-md)] transition-colors hover:bg-white"
        >
          <Grid2x2 className="h-4 w-4" aria-hidden="true" />
          <span>Mostrar todas as {photos.length} fotos</span>
        </button>
      </div>

      {/* Mobile Gallery Slider */}
      <div className="relative overflow-hidden rounded-[12px] bg-[var(--color-bg-subtle)] md:hidden">
        <button
          type="button"
          onClick={() => openAt(mobileIndex)}
          className="block aspect-[4/3] w-full cursor-pointer text-left"
          aria-label={`Abrir foto ${mobileIndex + 1} de ${photos.length}`}
        >
          <img
            src={photos[mobileIndex].src}
            alt={photos[mobileIndex].alt}
            className="h-full w-full object-cover"
          />
        </button>

        <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileIndex((i) => (i - 1 + photos.length) % photos.length)}
            aria-label="Foto anterior"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--color-text-primary)] shadow"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileIndex((i) => (i + 1) % photos.length)}
            aria-label="Próxima foto"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--color-text-primary)] shadow"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 rounded-[8px] bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]">
          {photos[mobileIndex].roomLabel}
        </div>
        <div className="absolute bottom-3 right-3 rounded-[8px] bg-[var(--color-bg-dark)]/85 px-3 py-1 text-xs font-semibold text-white tabular-nums">
          {mobileIndex + 1} / {photos.length}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria de fotos — ${title}`}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--color-bg-dark)]/96 text-white backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-white/15 px-4 py-4 md:px-8">
            <div>
              <p className="font-display text-base font-semibold md:text-lg">{title}</p>
              <p className="text-xs text-[#FDFBEC]/75 tabular-nums">
                Foto {activeIndex + 1} de {photos.length} · {photos[activeIndex].roomLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Fechar galeria"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Fechar</span>
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 py-4 md:px-14">
            <button
              type="button"
              onClick={() => setActiveIndex((i) => (i - 1 + photos.length) % photos.length)}
              aria-label="Foto anterior"
              className="absolute left-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[var(--color-text-primary)] shadow-lg hover:bg-[var(--color-brand-cyan-soft)] md:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex max-h-[68vh] max-w-4xl flex-col items-center">
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[60vh] w-auto rounded-[12px] object-contain shadow-2xl"
              />
              <p className="mt-3 text-center text-sm text-[#FDFBEC]/90">
                {photos[activeIndex].caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((i) => (i + 1) % photos.length)}
              aria-label="Próxima foto"
              className="absolute right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[var(--color-text-primary)] shadow-lg hover:bg-[var(--color-brand-cyan-soft)] md:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="no-scrollbar flex items-center justify-center gap-2 overflow-x-auto border-t border-white/15 px-4 py-3">
            {photos.map((photo, idx) => (
              <button
                key={`${photo.src}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-[8px] border-2 transition-all ${
                  idx === activeIndex
                    ? "border-[var(--color-brand-sun)] opacity-100"
                    : "border-transparent opacity-60 hover:opacity-90"
                }`}
                aria-label={`Ver foto ${idx + 1}: ${photo.roomLabel}`}
              >
                <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
