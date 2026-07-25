import { ShieldAlert, ArrowUpRight, ShieldCheck } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onOpenAdmin?: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0D] border-t border-white/[0.05] py-12 px-4 sm:px-6 lg:px-8" id="footer-container">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6" id="footer-content">
        
        {/* Brand Logotype */}
        <div className="flex items-center" id="footer-logo-area">
          <Logo className="h-6 w-auto text-white flex-shrink-0" />
        </div>

        {/* Info or links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-white/50" id="footer-links">
          <span className="text-white">US Headquarters</span>
          <span>•</span>
          <a href="mailto:partner@feviqo.com" className="hover:text-white transition-colors flex items-center gap-1">
            partner@feviqo.com
            <ArrowUpRight className="h-3 w-3 text-brand-accent" />
          </a>
          <span>•</span>
          <span>Terms & Privacy NDA</span>
          {onOpenAdmin && (
            <>
              <span>•</span>
              <button 
                onClick={onOpenAdmin}
                className="hover:text-brand-accent font-semibold transition-colors flex items-center gap-1 text-white/60 cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-brand-accent" />
                Admin Portal
              </button>
            </>
          )}
        </div>

        {/* Copyright */}
        <div className="text-xs text-white/30 text-center md:text-right" id="footer-copyright">
          © {new Date().getFullYear()} FEVIQO Agency. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
