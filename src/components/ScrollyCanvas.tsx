"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  // Create 144 images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    for (let i = 0; i <= 143; i++) {
      const img = new Image();
      // Format: frame_000_delay-0.042s.png
      const indexStr = String(i).padStart(3, "0");
      img.src = `/sequence/frame_${indexStr}_delay-0.042s.png`;
      loadedImages.push(img);
      
      img.onload = () => {
        loadedCount++;
        // Optionally handle loading state
      };
    }
    setImages(loadedImages);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const renderFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0 || !images[index]) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    
    // Set canvas dimensions to window size to handle retina displays & object-fit cover
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    // object-fit: cover logic
    if (canvasRatio > imgRatio) {
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    // Map scroll progress (0 to 1) to image index (0 to 143)
    const frameIndex = Math.min(
      images.length - 1,
      Math.floor(latest * images.length)
    );
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  // Initial draw and resize handler
  useEffect(() => {
    if (images.length > 0) {
      const initialFrame = Math.min(
        images.length - 1,
        Math.floor(scrollYProgress.get() * images.length)
      );
      renderFrame(initialFrame > 0 ? initialFrame : 0);
    }
    
    const handleResize = () => {
      const frameIndex = Math.min(
        images.length - 1,
        Math.floor(scrollYProgress.get() * images.length)
      );
      renderFrame(frameIndex > 0 ? frameIndex : 0);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full">
      <div className="sticky top-0 h-screen w-full bg-[#121212] overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />
        <div className="absolute inset-0 bg-black/30 pointer-events-none" /> {/* Subtle darkening overlay */}
      </div>
    </div>
  );
}
