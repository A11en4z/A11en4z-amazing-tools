import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselProps {
  slides: ReactNode[];
  label?: string;
  loop?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
}

export function Carousel({
  slides,
  label = "轮播内容",
  loop = true,
  showDots = true,
  showArrows = true,
  className = "",
}: CarouselProps) {
  const [viewportRef, emblaApi] = useEmblaCarousel({ loop, align: "start" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  return (
    <section
      className={["at-carousel", className].filter(Boolean).join(" ")}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="at-carousel-viewport" ref={viewportRef}>
        <div className="at-carousel-container">
          {slides.map((slide, index) => (
            <div
              className="at-carousel-slide"
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${slides.length}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
      {showArrows || showDots ? (
        <div className="at-carousel-controls">
          {showArrows ? (
            <button type="button" className="at-btn at-btn--icon" onClick={scrollPrev} aria-label="上一张">
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
          ) : (
            <span />
          )}
          {showDots ? (
            <div className="at-carousel-dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className="at-carousel-dot"
                  aria-label={`转到第 ${index + 1} 张`}
                  aria-current={selected === index ? "true" : undefined}
                  onClick={() => scrollTo(index)}
                />
              ))}
            </div>
          ) : (
            <span />
          )}
          {showArrows ? (
            <button type="button" className="at-btn at-btn--icon" onClick={scrollNext} aria-label="下一张">
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          ) : (
            <span />
          )}
        </div>
      ) : null}
    </section>
  );
}
