"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Maximize2,
  X
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode
} from "react";

import type { Screenshot } from "@/lib/site";
import { cn } from "@/lib/utils";

type PortfolioCaseStudyCardProps = {
  title: string;
  summary: string;
  screenshots: Screenshot[];
  cardIcon: ReactNode;
  modalIcon: ReactNode;
  cardMaturity: ReactNode;
  modalMaturity: ReactNode;
  cardMeta: ReactNode;
  modalDetails: ReactNode;
  previewTags?: ReactNode;
};

const cardIntervalMs = 4200;
const hoverIntervalMs = 1700;

const focusableSelector =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function PortfolioCaseStudyCard({
  title,
  summary,
  screenshots,
  cardIcon,
  modalIcon,
  cardMaturity,
  modalMaturity,
  cardMeta,
  modalDetails,
  previewTags
}: PortfolioCaseStudyCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCardActive, setIsCardActive] = useState(false);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const dialogId = useId();
  const titleId = useId();
  const summaryId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const enlargeButtonRef = useRef<HTMLButtonElement>(null);
  const expandedDialogRef = useRef<HTMLDivElement>(null);
  const expandedCloseButtonRef = useRef<HTMLButtonElement>(null);
  const expandedImageViewportRef = useRef<HTMLDivElement>(null);

  const count = screenshots.length;
  const hasScreenshots = count > 0;
  const activeIndex = hasScreenshots ? Math.min(currentIndex, count - 1) : 0;
  const activeScreenshot = screenshots[activeIndex];
  const expandedImageWidth = activeScreenshot?.width ?? 1600;
  const expandedImageHeight = activeScreenshot?.height ?? 900;
  const expandedImageScale = 0.75;
  const expandedCanvasWidth = Math.round(
    expandedImageWidth * expandedImageScale
  );
  const expandedCanvasHeight = Math.round(
    expandedImageHeight * expandedImageScale
  );
  const expandedZoomPercent = Math.round(expandedImageScale * 100);
  const isPortraitGallery =
    hasScreenshots &&
    screenshots.filter(
      (screenshot) =>
        typeof screenshot.height === "number" &&
        typeof screenshot.width === "number" &&
        screenshot.height > screenshot.width
    ).length > count / 2;

  const showPrevious = useCallback(() => {
    if (count < 2) {
      return;
    }

    setCurrentIndex((index) => (index === 0 ? count - 1 : index - 1));
  }, [count]);

  const showNext = useCallback(() => {
    if (count < 2) {
      return;
    }

    setCurrentIndex((index) => (index + 1) % count);
  }, [count]);

  const openExpandedImage = useCallback(() => {
    if (!hasScreenshots) {
      return;
    }

    setIsImageExpanded(true);
  }, [hasScreenshots]);

  const closeExpandedImage = useCallback(() => {
    setIsImageExpanded(false);
    window.requestAnimationFrame(() => enlargeButtonRef.current?.focus());
  }, []);

  const closeModal = useCallback(() => {
    setIsImageExpanded(false);
    setIsOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (count < 2 || isOpen) {
      return;
    }

    const interval = window.setInterval(
      showNext,
      isCardActive ? hoverIntervalMs : cardIntervalMs
    );

    return () => window.clearInterval(interval);
  }, [count, isCardActive, isOpen, showNext]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    if (!isImageExpanded) {
      closeButtonRef.current?.focus();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();

        if (isImageExpanded) {
          closeExpandedImage();
          return;
        }

        closeModal();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }

      if (event.key === "Tab") {
        const focusRoot = isImageExpanded
          ? expandedDialogRef.current
          : dialogRef.current;
        const focusableElements = Array.from(
          focusRoot?.querySelectorAll<HTMLElement>(focusableSelector) ?? []
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
          return;
        }

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }

        if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    closeExpandedImage,
    closeModal,
    isImageExpanded,
    isOpen,
    showNext,
    showPrevious
  ]);

  useEffect(() => {
    if (!isImageExpanded) {
      return;
    }

    expandedCloseButtonRef.current?.focus();
  }, [isImageExpanded]);

  useEffect(() => {
    if (!isImageExpanded) {
      return;
    }

    expandedImageViewportRef.current?.scrollTo({ left: 0, top: 0 });
  }, [activeIndex, isImageExpanded]);

  return (
    <article className="h-full min-w-0 break-words">
      <div
        className="group relative flex h-full min-w-0 flex-col overflow-hidden border border-white/10 bg-[#030405] text-left shadow-[0_24px_90px_rgba(0,0,0,0.3)] transition duration-300 hover:-translate-y-0.5 hover:border-[#1D6FFF]/35"
        onMouseEnter={() => setIsCardActive(true)}
        onMouseLeave={() => setIsCardActive(false)}
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          onFocus={() => setIsCardActive(true)}
          onBlur={() => setIsCardActive(false)}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030405]"
          aria-label={`Open ${title} case study`}
          aria-describedby={summaryId}
        />

        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#030405]">
          <DeckImages
            title={title}
            screenshots={screenshots}
            activeIndex={activeIndex}
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 48vw, 100vw"
            imageClassName="object-cover object-top opacity-88 transition duration-500 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030405]/86 via-[#030405]/10 to-transparent" />
          <div className="absolute left-4 top-4">{cardIcon}</div>
          <div className="absolute right-4 top-4 max-w-[13rem]">
            {cardMaturity}
          </div>
          {count > 1 ? (
            <div
              className="absolute bottom-4 left-4 flex gap-1.5"
              aria-hidden="true"
            >
              {screenshots.map((screenshot, index) => (
                <span
                  key={screenshot.src}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === activeIndex
                      ? "w-6 bg-[#F3C743]"
                      : "w-1.5 bg-white/38"
                  )}
                />
              ))}
            </div>
          ) : null}
          {count > 1 ? (
            <div className="absolute bottom-3 right-3 z-20 flex gap-2">
              <button
                type="button"
                onClick={showPrevious}
                onFocus={() => setIsCardActive(true)}
                onBlur={() => setIsCardActive(false)}
                className="epyk-icon-button flex size-9 items-center justify-center border border-white/10 text-[#DDE3EA] transition hover:border-[#1D6FFF]/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030405]"
                aria-label={`Scroll ${title} preview to previous screenshot`}
              >
                <ChevronLeft aria-hidden size={19} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={showNext}
                onFocus={() => setIsCardActive(true)}
                onBlur={() => setIsCardActive(false)}
                className="epyk-icon-button flex size-9 items-center justify-center border border-white/10 text-[#DDE3EA] transition hover:border-[#1D6FFF]/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030405]"
                aria-label={`Scroll ${title} preview to next screenshot`}
              >
                <ChevronRight aria-hidden size={19} strokeWidth={1.8} />
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-5">
          {cardMeta}
          <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F4F7FA]">
            {title}
          </h3>
          <p
            id={summaryId}
            className="mt-3 text-sm leading-6 text-[#A7B0BE]"
          >
            {summary}
          </p>
          {previewTags ? <div className="mt-5">{previewTags}</div> : null}
          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C96A3] transition group-hover:text-[#F4F7FA]">
              Open case study
            </span>
            <span className="flex size-9 items-center justify-center border border-white/10 text-[#DDE3EA] transition group-hover:border-[#1D6FFF]/35 group-hover:text-white">
              <ArrowUpRight aria-hidden size={17} strokeWidth={1.8} />
            </span>
          </div>
        </div>
      </div>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[9999] h-[100dvh] overflow-y-auto overscroll-contain bg-[#030405]/92 p-3 backdrop-blur-sm sm:p-6"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <section
            ref={dialogRef}
            id={dialogId}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-[10000] mx-auto my-0 flex min-h-0 w-full max-w-6xl flex-col overflow-hidden rounded-md border border-white/12 bg-[#07090D] shadow-[0_32px_120px_rgba(0,0,0,0.55)] sm:my-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-hidden"
          >
            <header className="flex min-w-0 items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5">{modalIcon}</div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C96A3]">
                    Portfolio case study
                  </p>
                  <h2
                    id={titleId}
                    className="mt-1 break-words text-2xl font-semibold tracking-tight text-[#F4F7FA]"
                  >
                    {title}
                  </h2>
                  <div className="mt-3">{modalMaturity}</div>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="epyk-icon-button flex size-10 shrink-0 items-center justify-center border border-white/10 text-[#DDE3EA] transition hover:border-[#1D6FFF]/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70"
                aria-label="Close case study"
              >
                <X aria-hidden size={19} strokeWidth={1.8} />
              </button>
            </header>

            <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.12fr)_minmax(22rem,0.88fr)] lg:overflow-hidden">
              <div className="min-w-0 border-b border-white/10 bg-[#030405] lg:border-b-0 lg:border-r">
                <div
                  className={cn(
                    "relative overflow-hidden",
                    isPortraitGallery
                      ? "h-[min(72vh,46rem)] min-h-[28rem]"
                      : "aspect-video"
                  )}
                >
                  <DeckImages
                    title={title}
                    screenshots={screenshots}
                    activeIndex={activeIndex}
                    sizes="(min-width: 1024px) 62vw, 100vw"
                    imageClassName="object-contain"
                  />

                  {count > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={showPrevious}
                        className="absolute left-3 top-1/2 z-30 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/15 bg-[#030405]/88 text-[#DDE3EA] shadow-[0_18px_50px_rgba(0,0,0,0.48)] backdrop-blur transition hover:border-[#1D6FFF]/45 hover:bg-[#07111F]/92 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70"
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft aria-hidden size={22} strokeWidth={1.8} />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        className="absolute right-3 top-1/2 z-30 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/15 bg-[#030405]/88 text-[#DDE3EA] shadow-[0_18px_50px_rgba(0,0,0,0.48)] backdrop-blur transition hover:border-[#1D6FFF]/45 hover:bg-[#07111F]/92 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70"
                        aria-label="Next screenshot"
                      >
                        <ChevronRight aria-hidden size={22} strokeWidth={1.8} />
                      </button>
                    </>
                  ) : null}

                  {activeScreenshot ? (
                    <button
                      ref={enlargeButtonRef}
                      type="button"
                      onClick={openExpandedImage}
                      className="absolute right-3 top-3 z-30 flex size-9 cursor-pointer items-center justify-center border border-white/15 bg-[#030405]/88 text-[#DDE3EA] shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur transition hover:border-[#1D6FFF]/45 hover:bg-[#07111F]/92 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 sm:size-10"
                      aria-label={`Enlarge ${title} screenshot`}
                    >
                      <Maximize2 aria-hidden size={16} strokeWidth={1.8} />
                    </button>
                  ) : null}
                </div>

                {activeScreenshot ? (
                  <p className="border-t border-white/10 px-4 py-3 text-xs leading-5 text-[#A7B0BE]">
                    {activeScreenshot.caption}
                  </p>
                ) : null}

                {count > 1 ? (
                  <div className="flex gap-2 overflow-x-auto overscroll-x-contain border-t border-white/10 p-3">
                    {screenshots.map((screenshot, index) => (
                      <button
                        key={screenshot.src}
                        type="button"
                        onClick={() => setCurrentIndex(index)}
                        aria-current={
                          index === activeIndex ? "true" : undefined
                        }
                        aria-label={`View screenshot ${index + 1}`}
                        className="relative h-16 w-28 shrink-0 cursor-pointer overflow-hidden border border-white/10 transition hover:border-[#1D6FFF]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 aria-current:border-[#F3C743]/60"
                      >
                        <Image
                          src={screenshot.src}
                          alt=""
                          fill
                          sizes="7rem"
                          loading="lazy"
                          className="object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="max-h-none min-w-0 overflow-y-auto p-5 sm:p-6 lg:max-h-[72vh]">
                {modalDetails}
              </div>
            </div>

            {isImageExpanded && activeScreenshot ? (
              <div
                ref={expandedDialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={`${title} enlarged screenshot`}
                className="fixed inset-0 z-[10050] flex h-[100dvh] flex-col bg-[#030405]/96 p-3 backdrop-blur-md sm:p-6"
                onPointerDown={(event) => {
                  if (event.target === event.currentTarget) {
                    closeExpandedImage();
                  }
                }}
              >
                <div className="mb-3 flex shrink-0 items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C96A3]">
                      Expanded screenshot · {expandedZoomPercent}%
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold text-[#F4F7FA]">
                      {title}
                      {count > 1 ? ` · ${activeIndex + 1} of ${count}` : ""}
                    </p>
                  </div>
                  <button
                    ref={expandedCloseButtonRef}
                    type="button"
                    onClick={closeExpandedImage}
                    className="epyk-icon-button flex size-10 shrink-0 items-center justify-center border border-white/15 bg-[#030405]/82 text-[#DDE3EA] shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur transition hover:border-[#1D6FFF]/45 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70"
                    aria-label="Close enlarged screenshot"
                  >
                    <X aria-hidden size={19} strokeWidth={1.8} />
                  </button>
                </div>

                <div className="relative min-h-0 flex-1 overflow-hidden rounded-sm border border-white/10 bg-[#030405] shadow-[0_32px_120px_rgba(0,0,0,0.55)]">
                  <div
                    ref={expandedImageViewportRef}
                    className="h-full overflow-auto overscroll-contain"
                  >
                    <div className="min-h-full min-w-full p-4 sm:p-6">
                      <div
                        className="relative"
                        style={{
                          width: `${expandedCanvasWidth}px`,
                          height: `${expandedCanvasHeight}px`
                        }}
                      >
                        <Image
                          key={activeScreenshot.src}
                          src={activeScreenshot.src}
                          alt={activeScreenshot.alt || `${title} screenshot`}
                          width={expandedImageWidth}
                          height={expandedImageHeight}
                          sizes="200vw"
                          loading="lazy"
                          className="block h-auto max-w-none"
                          style={{
                            width: `${expandedImageWidth}px`,
                            transform: `scale(${expandedImageScale})`,
                            transformOrigin: "top left"
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {count > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={showPrevious}
                        className="absolute left-3 top-1/2 z-30 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/15 bg-[#030405]/88 text-[#DDE3EA] shadow-[0_18px_50px_rgba(0,0,0,0.48)] backdrop-blur transition hover:border-[#1D6FFF]/45 hover:bg-[#07111F]/92 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70"
                        aria-label="Previous enlarged screenshot"
                      >
                        <ChevronLeft aria-hidden size={23} strokeWidth={1.8} />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        className="absolute right-3 top-1/2 z-30 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/15 bg-[#030405]/88 text-[#DDE3EA] shadow-[0_18px_50px_rgba(0,0,0,0.48)] backdrop-blur transition hover:border-[#1D6FFF]/45 hover:bg-[#07111F]/92 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70"
                        aria-label="Next enlarged screenshot"
                      >
                        <ChevronRight
                          aria-hidden
                          size={23}
                          strokeWidth={1.8}
                        />
                      </button>
                    </>
                  ) : null}
                </div>

                <p className="mt-3 max-h-24 shrink-0 overflow-y-auto border border-white/10 bg-[#07090D]/82 px-4 py-3 text-xs leading-5 text-[#A7B0BE]">
                  {activeScreenshot.caption}
                </p>
              </div>
            ) : null}
          </section>
        </div>
      ) : null}
    </article>
  );
}

type DeckImagesProps = {
  title: string;
  screenshots: Screenshot[];
  activeIndex: number;
  sizes: string;
  imageClassName?: string;
};

function DeckImages({
  title,
  screenshots,
  activeIndex,
  sizes,
  imageClassName
}: DeckImagesProps) {
  if (screenshots.length === 0) {
    return (
      <div className="flex h-full min-h-full items-center justify-center bg-[radial-gradient(circle_at_35%_20%,rgba(29,111,255,0.16),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))] text-[#8C96A3]">
        <ImageOff aria-hidden size={22} strokeWidth={1.7} />
      </div>
    );
  }

  return (
    <div
      className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ transform: `translateX(-${activeIndex * 100}%)` }}
    >
      {screenshots.map((screenshot) => (
        <div key={screenshot.src} className="relative h-full min-w-full">
          <Image
            src={screenshot.src}
            alt={screenshot.alt || `${title} screenshot`}
            fill
            sizes={sizes}
            loading="lazy"
            className={cn("h-full w-full", imageClassName)}
          />
        </div>
      ))}
    </div>
  );
}
