// app/products/page.tsx or components/ProductSection.tsx
import React from "react";
import {
  CardCarousel,
  CarousalAutoPlay,
  type CardItem,
} from "@/components/Carousel";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const products: CardItem[] = [
  {
    id: 1,
    title: "Wireless Noise-Canceling Headphones",
    category: "Audio",
    price: "$299.99",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
    actionText: "Buy Now",
    onAction: () => alert("Added Headphones to cart!"),
  },
  {
    id: 2,
    title: "Minimalist Mechanical Keyboard",
    category: "Accessories",
    price: "$149.00",
    imageUrl:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
    actionText: "View Details",
    onAction: () => console.log("Navigating to product 2"),
  },
  {
    id: 3,
    title: "Ergonomic Desk Chair",
    category: "Furniture",
    price: "$399.00",
    imageUrl:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
    actionText: "Buy Now",
    onAction: () => alert("Added Chair to cart!"),
  },
  {
    id: 4,
    title: 'Ultra-Wide Gaming Monitor 34"',
    category: "Displays",
    price: "$699.99",
    imageUrl:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60",
    actionText: "View Details",
  },
  {
    id: 5,
    title: "Studio Condenser Microphone",
    category: "Audio",
    price: "$129.50",
    imageUrl:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60",
  },
];

export default function FeaturedProductsPage() {
  const codeUsage = `
    import { CardCarousel, type CardItem } from "@/components/Carousel";
    import ComponentDemo from "../ComponentsDemo";

    const products: CardItem[] = [
  {
    id: 1,
    title: "Wireless Noise-Canceling Headphones",
    category: "Audio",
    price: "$299.99",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
    actionText: "Buy Now",
    onAction: () => alert("Added Headphones to cart!"),
  },
  {
    id: 2,
    title: "Minimalist Mechanical Keyboard",
    category: "Accessories",
    price: "$149.00",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
    actionText: "View Details",
    onAction: () => console.log("Navigating to product 2"),
  },
  {
    id: 3,
    title: "Ergonomic Desk Chair",
    category: "Furniture",
    price: "$399.00",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
    actionText: "Buy Now",
    onAction: () => alert("Added Chair to cart!"),
  },
  {
    id: 4,
    title: "Ultra-Wide Gaming Monitor 34\"",
    category: "Displays",
    price: "$699.99",
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60",
    actionText: "View Details",
  },
  {
    id: 5,
    title: "Studio Condenser Microphone",
    category: "Audio",
    price: "$129.50",
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60",
  },
];

    <main className="overflow-hidden flex flex-col gap-5 bg-slate-50 ">
      <ComponentDemo code={codeUsage}>
        <CardCarousel
        title="Trending Products"
        items={products}
      />
      </ComponentDemo>
    </main>
    `;

  const codeUsage2 = `
    import { CarousalAutoPlay, type CardItem } from "@/components/Carousel";
    import ComponentDemo from "../ComponentsDemo";

    const products: CardItem[] = [
  {
    id: 1,
    title: "Wireless Noise-Canceling Headphones",
    category: "Audio",
    price: "$299.99",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
    actionText: "Buy Now",
    onAction: () => alert("Added Headphones to cart!"),
  },
  {
    id: 2,
    title: "Minimalist Mechanical Keyboard",
    category: "Accessories",
    price: "$149.00",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
    actionText: "View Details",
    onAction: () => console.log("Navigating to product 2"),
  },
  {
    id: 3,
    title: "Ergonomic Desk Chair",
    category: "Furniture",
    price: "$399.00",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
    actionText: "Buy Now",
    onAction: () => alert("Added Chair to cart!"),
  },
  {
    id: 4,
    title: "Ultra-Wide Gaming Monitor 34\"",
    category: "Displays",
    price: "$699.99",
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60",
    actionText: "View Details",
  },
  {
    id: 5,
    title: "Studio Condenser Microphone",
    category: "Audio",
    price: "$129.50",
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60",
  },
];

    <main className="overflow-hidden flex flex-col gap-5 bg-slate-50 ">
      <CarousalAutoPlay
        title="Trending Products"
        slides={products}
        interval={1000}
      />
    </main>
    `;

    const propsData = [
      {
      prop: "variant",
      type: '"light" | "dark"',
      default: '"light"',
      description: "background color of the carousel",
      },
      {
      prop: "cardWidth",
      type: '"sm" | "md" | "lg',
      default: '"md"',
      description: "size of the product card",
      },
      {
      prop: "height",
      type: '"sm" | "md" | "lg',
      default: '"md"',
      description: "height of the carousel",
      },
      {
      prop: "interval",
      type: 'number',
      default: '"4000ms"',
      description: "Autoplay ext card after 4000ms",
      },
      {
      prop: "slides",
      type: '[{src : "imageUrl" , alt : "Title"}]',
      default: '[]',
      description: "Collection of images to show",
      },
      
      
    ]
  return (
    <div className="overflow-hidden w-full flex flex-col gap-8 bg-slate-50 p-2">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold">Carousel</h1>
        <p className="text-lg ">
          An interactive design element—also called a slider or slideshow—that
          rotates through multiple pieces of content, images, or cards in a
          single space
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold">Products Carousel with Controls</h1>
        <ComponentDemo code={codeUsage}>
          <CardCarousel title="Trending Products" items={products} />
        </ComponentDemo>
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold">Carousel AutoPlay</h1>
        <ComponentDemo code={codeUsage2}>
        <CarousalAutoPlay
          title="Trending Products"
          slides={products}
          interval={4000}
        />
      </ComponentDemo>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" 
          style={{ color: "var(--text-color)" }}
        >API Reference</h2>
        <PropsTable data={propsData} />
      </section>


    </div>
  );
}
