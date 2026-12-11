"use client";

import { useRef, type ReactNode } from "react";
import { EVENT } from "@/lib/event";

// Coordinates follow the wood beneath the floral trim in the 1448 × 1086 photo.
const leftPanel = "M494 227V893L326 906L310 885L282 859L284 846L249 837L248 671L258 643L245 621L260 587L271 584L279 533L285 527L279 500L287 464L306 449L314 426L298 403L309 389L291 362L307 342L296 314L314 299L318 273L340 267L345 246L391 248L404 239L454 251L461 231L477 247L483 224Z";
const rightPanel = "M952 223L976 215L986 244L1009 254L1023 243L1044 252L1097 247L1112 258L1138 247L1157 254L1173 243L1176 290L1189 306L1177 335L1185 351L1174 378L1182 398L1174 430L1183 447L1171 470L1181 496L1175 528L1186 548L1177 572L1187 597L1176 632L1194 649L1184 691L1197 711L1191 754L1177 778L1151 791L1168 805L1145 820L1155 842L1138 859L1123 891L1117 900L952 889Z";

function DoorArtwork() {
  return (
    <svg className="door-artwork" aria-hidden="true" viewBox="0 0 990 1086" preserveAspectRatio="xMidYMid slice">
      <defs>
        <image id="door-photo" href="/invitation/capiz-doorway.webp" width="1448" height="1086" />
        <path id="left-panel" d={leftPanel} />
        <path id="right-panel" d={rightPanel} />
        <clipPath id="left-panel-clip"><use href="#left-panel" /></clipPath>
        <clipPath id="right-panel-clip"><use href="#right-panel" /></clipPath>
        <linearGradient id="left-door-shade">
          <stop stopColor="#422313" stopOpacity=".12" />
          <stop offset="1" stopColor="#26150e" stopOpacity=".58" />
        </linearGradient>
        <linearGradient id="right-door-shade" href="#left-door-shade" x1="100%" x2="0%" />
        <mask id="door-surround" maskUnits="userSpaceOnUse" x="0" y="0" width="990" height="1086">
          <rect width="990" height="1086" fill="white" />
          <use href="#left-panel" fill="black" />
          <use href="#right-panel" x="-458" fill="black" />
        </mask>
      </defs>
      {/* The opening reveals the room already visible between the doors in the photo. */}
      <svg x="240" width="510" height="1086" viewBox="496 0 454 1086" preserveAspectRatio="none">
        <use href="#door-photo" />
        <rect className="door-room-shadow" x="496" width="454" height="1086" fill="#26150e" />
      </svg>
      <g className="door-leaf door-left">
        <use href="#door-photo" clipPath="url(#left-panel-clip)" />
        <use className="door-panel-shade" href="#left-panel" fill="url(#left-door-shade)" />
      </g>
      <g className="door-leaf door-right">
        <g transform="translate(-458 0)">
          <use href="#door-photo" clipPath="url(#right-panel-clip)" />
          <use className="door-panel-shade" href="#right-panel" fill="url(#right-door-shade)" />
        </g>
      </g>
      <g mask="url(#door-surround)">
        <svg width="494" height="1086" viewBox="0 0 494 1086"><use href="#door-photo" /></svg>
        <svg x="494" width="496" height="1086" viewBox="952 0 496 1086"><use href="#door-photo" /></svg>
      </g>
    </svg>
  );
}

export default function DoorCover({ children }: { children: ReactNode }) {
  const musicRef = useRef<HTMLAudioElement>(null);

  return (
    <details className="door-entry">
      <summary
        className="door-cover"
        aria-label={`View Invitation for ${EVENT.groom} and ${EVENT.bride}’s wedding`}
        onClick={(event) => {
          if (event.currentTarget.closest("details")?.open) {
            event.preventDefault();
            return;
          }
          musicRef.current?.play().catch(() => {
            // Guests can still open the invitation if playback is blocked.
          });
        }}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) {
            document.getElementById("couple")?.focus({ preventScroll: true });
          }
        }}
      >
        <DoorArtwork />
        <span className="door-inscription">
          <span className="door-overline">The wedding of</span>
          <span className="door-names">{EVENT.groom} <i>&amp;</i> {EVENT.bride}</span>
          <span className="door-date">{EVENT.date}</span>
          <span className="door-prompt">View Invitation</span>
        </span>
      </summary>
      <audio ref={musicRef} src="/music/background_music.mp3" preload="none" loop />
      {children}
    </details>
  );
}
