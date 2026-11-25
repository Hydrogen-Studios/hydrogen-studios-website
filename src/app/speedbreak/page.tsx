import type { Metadata } from "next";
import { speedbreakPitch } from "@/lib/product-content";
import { studioLinks } from "@/lib/studio-links";
import SocialIcon from "@/components/ui/SocialIcon";
import LandingFrame from "./LandingFrame";
import PrismCards from "./PrismCards";
import MediaGallery from "./MediaGallery";
import { developmentSteps, gameQuestions, gameSystems } from "./content";
import styles from "./Speedbreak.module.css";

export const metadata: Metadata = {
  title: "Speedbreak | An original game by Hydrogen Studios",
  description: "An open-world street-racing RPG where car culture meets a gritty crime story. Find your place in Blackwater’s underground. In development at Hydrogen Studios.",
};

export default function SpeedbreakPage() {
  return (
    <LandingFrame>
      <div className={styles.opening}>
        <section className={`${styles.hero} ${styles.wrap}`} id="speedbreak-intro" aria-label="Speedbreak introduction">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Open-world street-racing RPG</p>
            <h1 className={styles.display}>Find your<br /><span className={styles.gradientText}>place.</span></h1>
            <p className={styles.copy}>Build your ride. Earn your place in Blackwater’s underground.</p>
            <div className={styles.heroActions}>
              <a className={styles.pill} href={studioLinks.discord} target="_blank" rel="noopener noreferrer">Join studio Discord</a>
              <span className={styles.status}><strong>Alpha demo coming soon.</strong><br />Release date unannounced.</span>
            </div>
          </div>
          <PrismCards />
        </section>
      </div>

      <section className={styles.ledge} id="the-game">
        <div className={`${styles.wrap} ${styles.ledgeContent}`}>
          <div><p className={styles.kicker}>Welcome to Blackwater</p><h2>Car culture meets<br />a gritty crime story.</h2></div>
          <p className={styles.copy}>{speedbreakPitch}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.wrap} ${styles.world}`} id="blackwater">
        <div><p className={styles.kicker}>The world &amp; the story</p><h2 className={styles.display}>Beneath<br />the streets.</h2></div>
        <div>
          <p className={styles.worldIntro}>Finding your place is only the beginning.</p>
          <p className={styles.copy}>Blackwater is the setting for a story where car culture and crime meet. The ride you build and the place you earn in its underground sit alongside the corruption waiting beneath its streets.</p>
          <div className={styles.worldQuote}>Build your ride.<br />Earn your place.<br />Uncover what lies beneath.</div>
          <dl className={styles.facts}>
            {[["Setting", "Blackwater"], ["Genre", "Street-racing RPG"], ["Studio", "Hydrogen Studios"]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className={`${styles.section} ${styles.wrap} ${styles.systems}`} id="driving">
        <header className={styles.sectionHead}><div><p className={styles.kicker}>The game in development</p><h2 className={styles.display}>Built around<br />the drive.</h2></div><p>Driving, customization, and a crime story. Three parts of Speedbreak’s development direction.</p></header>
        <div className={styles.systemList}>
          {gameSystems.map((system) => <article className={styles.system} key={system.title}><p className={styles.kicker}>{system.label}</p><h3>{system.title}</h3><p>{system.description}</p></article>)}
        </div>
        <p className={styles.systemsNote}>Development direction, not a confirmed alpha feature list. Specific cars, parts, and handling systems are unannounced.</p>
      </section>

      <section className={`${styles.media} ${styles.section}`} id="speedbreak-media">
        <div className={styles.wrap}>
          <header className={styles.sectionHead}><div><p className={styles.kicker}>The visual side</p><h2 className={styles.display}>A closer look.</h2></div><p>Car culture, down to the details.</p></header>
          <MediaGallery />
          <div className={styles.mediaFoot}><div><h3>More from Hydrogen Studios</h3><p>Speedbreak trailer pending. Explore more from the studio in the meantime.</p></div><a className={styles.link} href={studioLinks.youtube} target="_blank" rel="noopener noreferrer"><SocialIcon name="youtube" />Studio YouTube</a></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.wrap} ${styles.development}`} id="development">
        <div><p className={styles.kicker}>In development</p><h2 className={styles.display}>Next stop:<br /><span className={styles.gradientText}>the alpha.</span></h2><p className={styles.copy}>The alpha demo is coming soon. Follow the project as more of Speedbreak is ready to share.</p><a className={`${styles.pill} ${styles.dark}`} href={studioLinks.discord} target="_blank" rel="noopener noreferrer">Follow on studio Discord</a></div>
        <ol className={styles.roadmap} aria-label="Current development status">
          {developmentSteps.map((step) => <li key={step.label}><span className={styles.kicker}>{step.label}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}
        </ol>
      </section>

      <section className={`${styles.community} ${styles.section}`} id="community">
        <div className={styles.wrap}>
          <header className={styles.sectionHead}><div><p className={styles.kicker}>Stay close to the project</p><h2 className={styles.display}>The next chapter.<br /><span className={styles.gradientText}>Be there.</span></h2></div><p>Follow the studio, join the conversation, and stay connected as Speedbreak takes shape.</p></header>
          <div className={styles.socials}>
            {[
              { label: "Discord", icon: "discord" as const, href: studioLinks.discord, copy: "Join the Hydrogen Studios community." },
              { label: "YouTube", icon: "youtube" as const, href: studioLinks.youtube, copy: "Explore videos from the studio." },
              { label: "Instagram", icon: "instagram" as const, href: studioLinks.instagram, copy: "Follow Hydrogen Studios on Instagram." },
            ].map((social) => <a className={styles.social} key={social.label} href={social.href} target="_blank" rel="noopener noreferrer"><span><SocialIcon name={social.icon} />{social.label}</span><p>{social.copy}</p></a>)}
          </div>
          <div className={styles.pendingLinks}><div>Steam wishlist<span>Store page pending</span></div><div>Support on Patreon<span>Destination pending</span></div></div>
        </div>
      </section>

      <section className={`${styles.faq} ${styles.section} ${styles.wrap}`} id="speedbreak-faq">
        <div className={styles.faqIntro}><p className={styles.kicker}>A few essentials</p><h2 className={styles.display}>Before<br />you go.</h2><p className={styles.copy}>More to ask?<br /><a className={styles.link} href={studioLinks.email}>Contact the studio</a></p></div>
        <div>
          {gameQuestions.map((item) => <details key={item.question} name="speedbreak-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}
          <details name="speedbreak-faq"><summary>Where can I wishlist or support the game?</summary><p>The Steam page and Patreon destination are pending. Until those links are available, you can follow development through the studio’s <a href={studioLinks.discord} target="_blank" rel="noopener noreferrer">Discord</a>, <a href={studioLinks.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>, and <a href={studioLinks.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</p></details>
          <details name="speedbreak-faq"><summary>Is there a press kit?</summary><p>Press materials are not yet available to download here. For press enquiries, contact <a href={studioLinks.email}>contact@hydrogenstudios.us</a>.</p></details>
        </div>
      </section>
    </LandingFrame>
  );
}
