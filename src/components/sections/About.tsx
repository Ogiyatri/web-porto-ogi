"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Maximize2,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";

type PhotoCaptionKey = "photos.kemendagri" | "photos.portrait1" | "photos.portrait2";

interface ProfilePhoto {
  src: string;
  alt: string;
  captionKey: PhotoCaptionKey;
  fit: "contain" | "cover";
  objectPosition: string;
}

const profilePhotos: ProfilePhoto[] = [
  {
    src: "/images/profile/ogi-4.jpeg",
    alt: "Ogi Yatri Malakiano di Kementerian Dalam Negeri Republik Indonesia",
    captionKey: "photos.kemendagri",
    fit: "contain",
    objectPosition: "50% 50%",
  },
  {
    src: "/images/profile/ogi-2.png",
    alt: "Ogi Yatri Malakiano",
    captionKey: "photos.portrait1",
    fit: "cover",
    objectPosition: "50% 84%",
  },
  {
    src: "/images/profile/ogi-3.png",
    alt: "Ogi Yatri Malakiano",
    captionKey: "photos.portrait2",
    fit: "cover",
    objectPosition: "50% 82%",
  },
];

const stats = [
  { key: "projects", value: "7+" },
  { key: "modules", value: "20+" },
  { key: "features", value: "30+" },
  { key: "experience", value: "1+" },
];

function AnimatedCounter({ value }: Readonly<{ value: string }>) {
  return (
    <span className="text-3xl font-bold text-primary">{value}</span>
  );
}

export function About() {
  const t = useTranslations("about");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const totalPhotos = profilePhotos.length;
  const currentPhoto = profilePhotos[activeIndex];

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalPhotos);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  useEffect(() => {
    if (isPaused || isLightboxOpen) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalPhotos);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, isLightboxOpen, totalPhotos]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % totalPhotos);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, totalPhotos]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -z-10" />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section header */}
        <motion.div variants={itemVariants} className="mb-16">
          <p className="text-primary font-mono text-sm mb-1">{t("subtitle")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold">{t("title")}</h2>
          <div className="mt-3 h-px w-12 bg-primary" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo side */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <div
              className="w-full max-w-[460px] px-2 sm:px-0"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 rounded-2xl blur-xl" />
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl bg-muted/40">
                  <div className="relative w-full aspect-[4/3]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentPhoto.src}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="absolute inset-0 cursor-zoom-in"
                        onClick={() => setIsLightboxOpen(true)}
                      >
                        <Image
                          src={currentPhoto.src}
                          alt={currentPhoto.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 460px"
                          className={
                            currentPhoto.fit === "contain"
                              ? "object-contain"
                              : "object-cover"
                          }
                          style={{ objectPosition: currentPhoto.objectPosition }}
                          priority={activeIndex === 0}
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Subtle bottom edge gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background/40 to-transparent" />

                    {/* Expand to full view button */}
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      aria-label={t("photos.expand")}
                      title={t("photos.expand")}
                      className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-background/70 backdrop-blur-md border border-border/70 text-foreground/80 hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info card floating */}
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-5 -right-2 sm:-right-5 z-10 bg-background/95 backdrop-blur-sm border border-border rounded-xl p-3 sm:p-4 shadow-xl"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <GraduationCap className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <div className="font-semibold text-xs">Universitas Andalas</div>
                      <div className="text-muted-foreground text-xs">Cumlaude — 3.63 GPA</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [4, -4, 4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-5 -left-2 sm:-left-5 z-10 bg-background/95 backdrop-blur-sm border border-border rounded-xl p-3 sm:p-4 shadow-xl"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-yellow-500 shrink-0" />
                    <div>
                      <div className="font-semibold text-xs text-green-500">Available</div>
                      <div className="text-muted-foreground text-xs">Open to opportunities</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Carousel controls & thumbnails below frame so photo stays 100% unobstructed */}
              <div className="mt-9 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label={t("photos.prev")}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex flex-col items-center gap-2 min-w-0">
                  <div className="flex items-center gap-2">
                    {profilePhotos.map((photo, index) => {
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-label={t(photo.captionKey)}
                          aria-current={isActive ? "true" : undefined}
                          className={`relative h-8 w-11 rounded-md overflow-hidden border transition-all ${
                            isActive
                              ? "border-primary ring-2 ring-primary/30 scale-105"
                              : "border-border opacity-60 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="44px"
                            className="object-cover"
                            style={{ objectPosition: photo.objectPosition }}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs font-mono text-muted-foreground truncate max-w-full">
                    {activeIndex + 1}/{totalPhotos} {t(currentPhoto.captionKey)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label={t("photos.next")}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t("description1")}
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t("description2")}
              </p>
            </motion.div>

            {/* Info badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 text-sm bg-muted rounded-lg px-3 py-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{t("location")}</span>
              </div>
              <div className="flex items-center gap-2 text-sm bg-muted rounded-lg px-3 py-2">
                <Briefcase className="h-4 w-4 text-primary" />
                <span>CV. Solusi Teknologi Kreatif</span>
              </div>
              <div className="flex items-center gap-2 text-sm bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20 rounded-lg px-3 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span>{t("availability")}</span>
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.key}
                  className="bg-muted/50 border border-border rounded-xl p-4 text-center hover:border-primary/50 transition-colors"
                >
                  <AnimatedCounter value={stat.value} />
                  <div className="text-xs text-muted-foreground mt-1">
                    {t(`stats.${stat.key}` as "stats.projects" | "stats.modules" | "stats.features" | "stats.experience")}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>

    <AnimatePresence>
      {isLightboxOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t(currentPhoto.captionKey)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl flex flex-col items-center gap-4"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label={t("photos.close")}
              className="self-end flex h-9 w-9 items-center justify-center rounded-full bg-background/80 border border-border text-foreground hover:text-primary transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-2xl overflow-hidden border border-border/60 bg-black/40">
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={goToPrev}
                aria-label={t("photos.prev")}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-background/80 border border-border text-foreground hover:text-primary transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-mono text-white/90">
                {activeIndex + 1}/{totalPhotos} — {t(currentPhoto.captionKey)}
              </span>
              <button
                type="button"
                onClick={goToNext}
                aria-label={t("photos.next")}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-background/80 border border-border text-foreground hover:text-primary transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
