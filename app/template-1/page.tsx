import Image from "next/image";
import DoorCover from "@/components/template-1/DoorCover";
import Hero from "@/components/template-1/Hero";
import RsvpForm from "@/components/template-1/RsvpForm";
import { EVENT } from "@/lib/event";
import { venueDirectionsUrl } from "@/lib/maps";

export default function Invitation() {
  return (
    <DoorCover>
      <main className="invitation">
        <header className="masthead">
          <a className="wordmark" href="#invitation" aria-label="Harry and Daphne, invitation">H<i>&amp;</i>D</a>
          <nav aria-label="Wedding navigation">
            <a href="#invitation">Invitation</a>
            <a href="#celebration">Celebration</a>
            <a className="nav-reply" href="#rsvp">RSVP <span aria-hidden="true">↗</span></a>
          </nav>
        </header>
        <Hero />
        <section className="detail-band" aria-label="Wedding details">
          <dl>
            <div><dt>The date</dt><dd><time dateTime={EVENT.dateISO}>{EVENT.date}</time></dd></div>
            <div><dt>The time</dt><dd>{EVENT.time}</dd></div>
            <div><dt>The venue</dt><dd>{EVENT.venue}</dd></div>
          </dl>
        </section>
        <section className="venue-section" id="celebration" aria-labelledby="venue-name">
          <Image src="/invitation/capiz-doorway.webp" alt="White flowers and glowing parol lanterns frame a pair of open capiz doors." width={1448} height={1086} sizes="(max-width: 760px) 90vw, 40vw" />
          <div>
            <p className="eyebrow opening">The celebration</p>
            <h2 id="venue-name">{EVENT.venue}</h2>
            <p>{EVENT.weekday}, {EVENT.date}<br />{EVENT.time} · Philippine time</p>
            <a className="text-link" href={venueDirectionsUrl} target="_blank" rel="noopener">Get directions <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="reply-section" id="rsvp" aria-labelledby="reply-title">
          <div className="reply-inner">
            <div className="reply-copy">
              <p className="eyebrow opening">RSVP</p>
              <h2 id="reply-title">Kindly reply</h2>
              <p>We’d love to know if you’ll be joining us.</p>
              <div className="reply-event">
                <time dateTime={EVENT.dateISO}>{EVENT.date} · {EVENT.time}</time>
                <span>{EVENT.venue}</span>
              </div>
            </div>
            <RsvpForm />
          </div>
        </section>
        <footer><span lang="fil">Salamat,</span> {EVENT.groom} &amp; {EVENT.bride}</footer>
      </main>
    </DoorCover>
  );
}
