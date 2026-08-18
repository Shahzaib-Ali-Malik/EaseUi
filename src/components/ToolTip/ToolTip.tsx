import { cva, type VariantProps } from "class-variance-authority";
import React, { forwardRef, useRef, useState } from "react";
import { cn } from "@/libs/utils"
import { Slot } from "@radix-ui/react-slot";



  const toolTipVariants =cva(
  "absolute z-50 px-3 py-1.5 text-xs font-medium rounded-md shadow-md pointer-events-none whitespace-nowrap transition-opacity duration-150",
   {
     variants:{
      variant:{
        light: "bg-white text-gray-900 shadow-2xl border border-gray-200 hover:shadow-xl",
        dark: "bg-slate-900 text-white shadow-lg border border-slate-700 hover:shadow-xl",
      },
      position :{
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
      },
    },
    defaultVariants:{
      variant : "light",
      position: "top"
    }
   }
)

interface toolTipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toolTipVariants> {
    asChild?: boolean,
    content? : string,
    delay? : number,
    children?: React.ReactNode;
    
}

const ToolTip = forwardRef<HTMLDivElement, toolTipProps>(
  (
    {
      className,
      asChild = false,
      content,
      variant,
      position,
      children,
      delay = 100,
      ...props
    },
    ref
  )=> {
    let [isVisible , setIsvisible] = useState(false);
    let timeoutRef = useRef<NodeJS.Timeout | null>(null)
    let Comp = asChild ? Slot : "div"

    const handleMouserOver = ()=>{
      if(delay>0){
        timeoutRef.current = setTimeout(()=>{
          setIsvisible(true);
        },delay)
      }else{
        setIsvisible(false)
      }
    }

    const handleMouseLeave = ()=>{
      if(timeoutRef.current) clearInterval(timeoutRef.current);
      setIsvisible(false);
    }

    return (
      <div
      ref={ref}
      className="relative inline-flex items-center justify-center"
      onMouseOver = {handleMouserOver}
      onMouseLeave={handleMouseLeave}
      >
        {children}
        {
          isVisible && <Comp
            role="tooltip"
            className={cn(toolTipVariants({ variant, position }), className)}
            {...props}
          >
            {content}
          </Comp>
        }
      </div>
    )
  }
)

ToolTip.displayName = "ToolTip"



export {ToolTip,  toolTipVariants }