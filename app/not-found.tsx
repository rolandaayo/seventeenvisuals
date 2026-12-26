import type React from "react";
import Link from "next/link";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { ArrowLeft, Clapperboard } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <div className="pt-20 md:pt-32 pb-20 md:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Clapperboard className="w-8 h-8 text-white" />
          </div>
          <span className="text-white/60 font-bold text-sm tracking-widest uppercase">
            Scene Missing
          </span>
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black text-white mt-4 mb-6">
            404
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on set.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white text-black font-bold uppercase tracking-wide text-sm px-8 py-4 rounded-lg hover:bg-white/90 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-bold uppercase tracking-wide text-sm px-8 py-4 rounded-lg hover:border-white hover:bg-white/10 transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
