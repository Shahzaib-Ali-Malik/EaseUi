import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React, { forwardRef, useRef } from "react";
import { cn } from "@/libs/utils";

const cardCarouselVariants = cva("w-full mx-auto py-4", {
  variants: {
    variant: {
      light: "text-slate-900",
      dark: "text-white",
    },
    cardWidth: {
      sm: "[&_.carousel-card]:w-56",
      md: "[&_.carousel-card]:w-60",
      lg: "[&_.carousel-card]:w-88",
    },
  },
  defaultVariants: {
    variant: "light",
    cardWidth: "md",
  },
});

export interface CardItem {
  id: string | number;
  title: string;
  category?: string;
  price?: string;
  imageUrl: string;
  actionText?: string;
  onAction?: () => void;
}

export interface CardCarouselProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardCarouselVariants> {
  asChild?: boolean;
  title?: string;
  items: CardItem[];
}

const CardCarousel = forwardRef<HTMLDivElement, CardCarouselProps>(
  (
    {
      className,
      asChild = false,
      title,
      items = [],
      variant,
      cardWidth,
      ...props
    },
    ref
  ) => {
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);
    const Comp = asChild ? Slot : "div";
    
    const scroll = (direction: "left" | "right") => {
      if (!scrollContainerRef.current) return;
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    };

    return (
      <Comp
        ref={ref}
        className={cn(cardCarouselVariants({ variant, cardWidth }), className)}
        {...props}
      >
        {/* Header with Title & Controls */}
        <div className="flex items-center justify-between mb-4 px-2">
          {title && <h2 className="text-2xl font-bold tracking-tight">{title}</h2>}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-full border shadow-sm transition",
                variant === "dark"
                  ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              &#10094;
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-full border shadow-sm transition",
                variant === "dark"
                  ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              &#10095;
            </button>
          </div>
        </div>

        {/* Scroll Area */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 px-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "carousel-card snap-start shrink-0 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col border",
                variant === "dark"
                  ? "bg-slate-900 border-slate-800 text-white"
                  : "bg-white border-slate-200 text-slate-900"
              )}
            >
              <div className="h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                  {item.category && (
                    <span className="text-xs uppercase tracking-wider font-semibold text-indigo-500">
                      {item.category}
                    </span>
                  )}
                  <h3 className="text-base font-medium mt-1 line-clamp-1">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  {item.price && <span className="text-lg font-bold">{item.price}</span>}
                  <button
                    type="button"
                    onClick={item.onAction}
                    className="text-sm px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
                  >
                    {item.actionText || "View"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Comp>
    );
  }
);

CardCarousel.displayName = "Carousal";
export { CardCarousel, cardCarouselVariants };