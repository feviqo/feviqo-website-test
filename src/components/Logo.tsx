import React from "react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-6 text-white" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 600 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FEVIQO Logo"
    >
      <g transform="translate(35, 0) skewX(-16)">
        {/* F */}
        {/* Green top slanted bar */}
        <rect
          x="10"
          y="50"
          width="80"
          height="24"
          fill="#22C55E"
        />
        {/* White stem and middle bar */}
        <rect
          x="10"
          y="74"
          width="24"
          height="76"
          fill="currentColor"
        />
        <rect
          x="34"
          y="95"
          width="46"
          height="24"
          fill="currentColor"
        />

        {/* E */}
        <rect
          x="110"
          y="50"
          width="24"
          height="100"
          fill="currentColor"
        />
        <rect
          x="134"
          y="50"
          width="56"
          height="24"
          fill="currentColor"
        />
        <rect
          x="134"
          y="95"
          width="41"
          height="24"
          fill="currentColor"
        />
        <rect
          x="134"
          y="126"
          width="56"
          height="24"
          fill="currentColor"
        />

        {/* V */}
        <polygon
          points="205,50 231,50 248,110 265,50 291,50 261,150 235,150"
          fill="currentColor"
        />

        {/* I */}
        <rect
          x="310"
          y="50"
          width="24"
          height="100"
          fill="currentColor"
        />

        {/* Q */}
        <path
          d="M 371,50 H 424 A 16,16 0 0 1 440,66 V 134 A 16,16 0 0 1 424,150 H 371 A 16,16 0 0 1 355,134 V 66 A 16,16 0 0 1 371,50 Z M 379,74 V 126 A 4,4 0 0 0 383,130 H 412 A 4,4 0 0 0 416,126 V 74 A 4,4 0 0 0 412,70 H 383 A 4,4 0 0 0 379,74 Z"
          fill="currentColor"
          fillRule="evenodd"
        />
        {/* Green tail of Q */}
        <polygon
          points="410,110 430,110 455,135 455,155 435,155 410,130"
          fill="#22C55E"
        />

        {/* O */}
        <path
          d="M 476,50 H 529 A 16,16 0 0 1 545,66 V 134 A 16,16 0 0 1 529,150 H 476 A 16,16 0 0 1 460,134 V 66 A 16,16 0 0 1 476,50 Z M 484,74 V 126 A 4,4 0 0 0 488,130 H 517 A 4,4 0 0 0 521,126 V 74 A 4,4 0 0 0 517,70 H 488 A 4,4 0 0 0 484,74 Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </g>
    </svg>
  );
}
