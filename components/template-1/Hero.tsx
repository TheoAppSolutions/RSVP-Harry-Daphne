import Image from "next/image";
import { EVENT } from "@/lib/event";

function Postmark() {
  return (
    <svg className="postmark" aria-hidden="true" viewBox="0 0 108 108">
      <defs><path id="stamp-arc" d="M 17,54 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" /></defs>
      <circle cx="54" cy="54" r="51" />
      <circle cx="54" cy="54" r="47.5" />
      <circle cx="54" cy="54" r="30" />
      <text><textPath href="#stamp-arc" startOffset="25%" textAnchor="middle">PILIPINAS</textPath></text>
      <text x="54" y="87" textAnchor="middle">• 2027 •</text>
      <g strokeWidth="2.4">
        <circle cx="54" cy="53" r="9" fill="currentColor" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M54 34v7 M51 36l1 5 M57 36l-1 5" transform={`rotate(${i * 45} 54 53)`} />)}
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="invitation" className="cover" aria-labelledby="couple">
      <div>
        <p className="eyebrow opening">The wedding of</p>
        <h1 id="couple" tabIndex={-1}>{EVENT.groom}<span><i>&amp;</i> {EVENT.bride}</span></h1>
        <p className="greeting">Together with our families, we invite you to celebrate our marriage in the Philippines.</p>
        <a className="action" href="#rsvp">Kindly RSVP <span aria-hidden="true">↗</span></a>
      </div>
      <figure className="print">
        <Image className="postcard-art" src="/invitation/philippine-jeepney.webp" alt="A hand-painted Philippine jeepney passing rice paddies, coconut palms and a bahay kubo." width={1402} height={1122} priority sizes="(max-width: 760px) 88vw, (max-width: 1300px) 45vw, 580px" />
        <figcaption><span lang="fil">Mabuhay!</span><small>The Philippines</small></figcaption>
        <Postmark />
      </figure>
    </section>
  );
}
