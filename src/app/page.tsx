import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212]">
      {/* 500vh scrolly section */}
      <div className="relative hover:cursor-default">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* Content under the scroll */}
      <Projects />
      
      {/* Simple Footer */}
      <footer className="w-full py-12 text-center text-white/30 border-t border-white/5 font-sans">
        <p>© {new Date().getFullYear()} Creative Developer. All rights reserved.</p>
      </footer>
    </main>
  );
}
