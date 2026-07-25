import { Calendar } from "lucide-react";
import Logo from "./Logo";

interface NavbarProps {
  onOpenBooking: (planName?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  return (
    <nav
      className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-brand-bg/80 backdrop-blur-md transition-all duration-300"
      id="navbar-container"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between" id="navbar-content">
          {/* Brand Logo - Styled exactly to match FEVIQO design */}
          <div className="flex items-center" id="navbar-logo-area">
            <a
              href="#"
              className="group flex items-center hover:opacity-90 transition-opacity"
              id="navbar-logo-link"
            >
              <Logo className="h-7 sm:h-8 w-auto text-white flex-shrink-0" />
            </a>
          </div>

          {/* Right action button */}
          <div className="flex items-center gap-4" id="navbar-actions-area">
            {/* Strategy CTA Button */}
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-4 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-xs font-semibold tracking-wider text-white uppercase hover:bg-brand-accent/90 focus:outline-none transition-all duration-300 shadow-md shadow-brand-accent/20 active:scale-95 cursor-pointer animate-pulse-subtle"
              id="book-strategy-call-navbar-btn"
            >
              <Calendar className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
              <span className="hidden xs:inline">Book a Strategy Call</span>
              <span className="xs:hidden inline">Book Call</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
