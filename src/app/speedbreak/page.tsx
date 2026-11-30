import type { Metadata } from "next";
import { speedbreakPitch } from "@/lib/product-content";
import { studioLinks } from "@/lib/studio-links";
import SocialIcon from "@/components/ui/SocialIcon";
import LandingFrame from "./LandingFrame";
import PrismCards from "./PrismCards";
import MediaGallery from "./MediaGallery";
import FaqAccordion from "./FaqAccordion";
import SupportIcon from "./SupportIcon";
import { developmentSteps, gameQuestions, gameSystems } from "./content";
import styles from "./Speedbreak.module.css";

export const metadata: Metadata = {
  title: "Speedbreak | An original game by Hydrogen Studios",
  description: "An open-world street-racing RPG where car culture meets a gritty crime story. Find your place in Blackwater’s underground. In development at Hydrogen Studios.",
};

export default function SpeedbreakPage() {
  return (
    <LandingFrame hero={
      <>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Open-world street-racing RPG</p>
          <h1 className={styles.display}>Reimagining<br />the racing<br /><span className={styles.gradientText}>genre.</span></h1>
          <p className={styles.copy}>Build your ride. Earn your place in Blackwater’s underground.</p>
        </div>
        <PrismCards />
        <div className={`${styles.socials} ${styles.heroSocials}`}>
          <a className={styles.social} href={studioLinks.discordSpeedbreak} target="_blank" rel="noopener noreferrer"><span><SocialIcon name="discord" />Discord</span><p>Join the community.</p></a>
          <div className={`${styles.social} ${styles.unavailable}`} role="link" aria-disabled="true" data-reveal><span><SupportIcon name="steam" />Wishlist on Steam</span><p>Coming soon.</p></div>
          <div className={`${styles.social} ${styles.unavailable}`} role="link" aria-disabled="true" data-reveal><span><SupportIcon name="patreon" />Support on Patreon</span><p>Coming soon.</p></div>
        </div>
      </>
    }>

      <section className={styles.ledge} id="the-game">
        <div className={`${styles.wrap} ${styles.ledgeContent}`}>
          <div className={styles.ledgeIntro}><p className={styles.kicker}>Welcome to Blackwater</p><h2>Car culture meets<br />a gritty crime story.</h2></div>
          <p className={styles.copy}>{speedbreakPitch}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.wrap} ${styles.world}`} id="blackwater">
        <div><p className={styles.kicker}>The world &amp; the story</p><h2 className={styles.display}>Beneath<br />the streets.</h2></div>
        <div>
          <p className={styles.worldIntro}>Finding your place is only the beginning.</p>
          <p className={styles.copy}>Car culture runs deep in Blackwater. Build a ride that’s yours, find your way into the underground, and dig into a gritty crime story. There’s more to this city than what you see from behind the wheel.</p>
          <div className={styles.worldQuote} data-reveal>Build your ride.<br />Earn your place.<br />Uncover what lies beneath.</div>
          <dl className={styles.facts}>
            {[["Setting", "Blackwater"], ["Genre", "Street-racing RPG"], ["Studio", "Hydrogen Studios"]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className={`${styles.section} ${styles.wrap} ${styles.systems}`} id="driving">
        <header className={styles.sectionHead}><div><p className={styles.kicker}>Made for the drive</p><h2 className={styles.display}>Built around<br />the drive.</h2></div><p>The feel of the car. The freedom to make it yours. A reason to keep driving.</p></header>
        <div className={styles.systemList}>
          {gameSystems.map((system) => <article className={styles.system} key={system.title}><p className={styles.kicker}>{system.label}</p><h3>{system.title}</h3><p>{system.description}</p></article>)}
        </div>
      </section>

      <section className={`${styles.media} ${styles.section}`} id="speedbreak-media">
        <div className={styles.wrap}>
          <header className={styles.sectionHead}><div><p className={styles.kicker}>The visual side</p><h2 className={styles.display}>A closer look.</h2></div><p>Car culture, down to the details.</p></header>
          <MediaGallery />
          <div className={styles.mediaFoot}><div><h3>See what we’re working on.</h3><p>Find videos and updates on the studio’s YouTube channel.</p></div><a className={styles.link} href={studioLinks.youtubeSpeedbreak} target="_blank" rel="noopener noreferrer"><SocialIcon name="youtube" />Studio YouTube</a></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.wrap} ${styles.development}`} id="development">
        <div><p className={styles.kicker}>In development</p><h2 className={styles.display}>Next stop:<br /><span className={styles.gradientText}>the alpha.</span></h2><p className={styles.copy}>Your first drive through Blackwater is on the way. We’re working toward an alpha demo. When it’s ready, you’ll find your way in right here.</p><button className={`${styles.pill} ${styles.dark}`} type="button" disabled>Coming soon</button></div>
        <ol className={styles.roadmap} aria-label="Current development status">
          {developmentSteps.map((step) => <li key={step.label}><span className={styles.kicker}>{step.label}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}
        </ol>
      </section>

      <section className={`${styles.community} ${styles.section}`} id="community">
        <div className={styles.wrap}>
          <header className={styles.sectionHead}><div><p className={styles.kicker}>Stay close to the project</p><h2 className={styles.display}>The next chapter.<br /><span className={styles.gradientText}>Be there.</span></h2></div><p>Follow the studio, join the conversation, and stay connected as Speedbreak takes shape.</p></header>
          <div className={styles.socials}>
            {[
              { label: "Discord", icon: "discord" as const, href: studioLinks.discordSpeedbreak, copy: "Keep up with Speedbreak development." },
              { label: "YouTube", icon: "youtube" as const, href: studioLinks.youtubeSpeedbreak, copy: "Explore videos from the studio." },
              { label: "Instagram", icon: "instagram" as const, href: studioLinks.instagramSpeedbreak, copy: "Follow Speedbreak on Instagram." },
            ].map((social) => <a className={styles.social} key={social.label} href={social.href} target="_blank" rel="noopener noreferrer"><span><SocialIcon name={social.icon} />{social.label}</span><p>{social.copy}</p></a>)}
          </div>
          <div className={styles.pendingLinks}><div>Steam wishlist<span>Store page pending</span></div><div>Support on Patreon<span>Destination pending</span></div></div>
        </div>
      </section>

      <section className={`${styles.faq} ${styles.section} ${styles.wrap}`} id="speedbreak-faq">
        <div className={styles.faqIntro}><p className={styles.kicker}>A few essentials</p><h2 className={styles.display}>Before<br />you go.</h2><p className={styles.copy}>More to ask?<br /><a className={styles.link} href={studioLinks.email}>Contact the studio</a></p></div>
        <FaqAccordion items={[
          ...gameQuestions.map((item) => ({ question: item.question, answer: <p>{item.answer}</p> })),
          { question: "Where can I wishlist or support the game?", answer: <p>Steam and Patreon links are coming soon. For now, join us on <a href={studioLinks.discordSpeedbreak} target="_blank" rel="noopener noreferrer">Discord</a>, watch the studio’s <a href={studioLinks.youtubeSpeedbreak} target="_blank" rel="noopener noreferrer">YouTube</a>, or follow along on <a href={studioLinks.instagramSpeedbreak} target="_blank" rel="noopener noreferrer">Instagram</a>.</p> },
          { question: "Is there a press kit?", answer: <p>For press enquiries and materials, get in touch at <a href={studioLinks.email}>contact@hydrogenstudios.us</a>.</p> },
        ]} />
      </section>
    </LandingFrame>
  );
}
