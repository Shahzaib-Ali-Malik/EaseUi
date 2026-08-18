import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { cn } from "@/libs/utils";

const cardCarouselVariants = cva(
    "relative w-full mx-auto overflow-hidden rounded-2xl shadow-lg border transition-all duration-300", {
  variants: {
    variant: {
      light: "text-slate-900",
      dark: "text-white",
    },
    height :{
        sm : "h-[350px]",
        md : "h-[450px]",
        lg : "h-[550px]",
    }
  },
  defaultVariants: {
    variant: "light",
    height: "md",
  },
});

export interface CardItem {
  id: string | number;
  title: string;
  category?: string;
  price?: string;
  imageUrl: string;
}

export interface CarousalAutoPlayProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardCarouselVariants> {
  asChild?: boolean;
  interval? : number
  slides: CardItem[];
}

const CarousalAutoPlay = forwardRef<HTMLDivElement, CarousalAutoPlayProps>(
  (
    {
      className,
      asChild = false,
      interval = 4000,
      slides = [],
      variant,
      height,
      ...props
    },
    ref
  ) => {
    let [currentIndex , setCurrentIndex] = useState<number>(0)
    let [isPaused , setIsPaused] = useState<boolean>(false);
    const Comp = asChild ? Slot : "div";
    
    useEffect(()=>{
        if(isPaused){
            return
        }
        let startInterval = setInterval(()=>{
            setCurrentIndex((prev)=>prev === slides.length - 1 ? 0 : prev + 1)
        },interval)
        console.log(currentIndex);
        
        return ()=>clearInterval(startInterval)
    },[isPaused,interval])
    

    return (
      <Comp
        ref={ref}
        onMouseOver={()=>setIsPaused(true)}
        onMouseLeave={()=>setIsPaused(false)}
        className={cn(cardCarouselVariants({ variant, height }), className)}
        {...props}
      >

        {/* Scroll Area */}
        <div
          className="flex gap-6  p-3 transition-transform duration-700 ease-in-out"
          style={{transform : `translateX(-${currentIndex * 100}%)`  }}
        >
          {slides.map((item) => (
            <div
              key={item.id}
              className="relative w-full h-full shrink-0"
            >
              <div className="h-100  w-full object-cover overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
              <div className="absolute bottom-2 left-2 text-4xl font-bold p-4 flex flex-col flex-grow justify-between">
               <h1>{item.title}</h1>
                
              </div>
            </div>
          ))}
         
        </div>
         <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-slate-300">
          {isPaused ? "⏸ Paused" : "▶ Autoplay"}
        </div>
      </Comp>
    );
  }
);

CarousalAutoPlay.displayName = "CarousalAutoPlay";
export { CarousalAutoPlay, cardCarouselVariants };