import Image from "next/image";
import styles from "./Hero.module.css";

const stats = [
  { val: "5", label: "Years of product experience" },
  { val: "4", label: "Industries shipped" },
  { val: "30%", label: "CRM cost reduction at Erudifi" },
  { val: "2×", label: "Agile certified (PO + SM)" },
];

const projects = [
  { name: "Cofibean AI", href: "https://cofibeanai.vercel.app/chat", icon: "/Cofibean_AI-32x32.png" },
  { name: "Nusantara Toon", href: "https://nusantaratoon.vercel.app/", icon: "/nusantara-toon-icon.png" },
  { name: "Gemati demo", href: "https://berceritaproject.vercel.app/", icon: "/gemati-icon.png" },
  { name: "Cargo 3D", href: "https://cargo3d-bice.vercel.app/", icon: "/cargo3d-icon.svg" },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.intro}>
        <div className={styles.content}>
          <h1 id="hero-title" className={styles.title}>
            Product Manager
            <em>&amp; Digital Strategist</em>
          </h1>

          <p className={styles.credentials}>
            5 years · Gaming · Fintech · IoT · Web3 · MBA @ UGM
          </p>

          <p className={styles.description}>
            I build digital products from zero to launch — bridging user research,
            technical documentation, and business strategy across multiple platforms and industries.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#projects">
              Explore projects <span aria-hidden="true">→</span>
            </a>
            <a className={styles.secondary} href="/candra-ardianto-portfolio.pdf">
              Portfolio PDF
            </a>
            <a className={styles.secondary} href="/candra-ardianto-cv.pdf">
              Download CV
            </a>
            <a className={styles.profileLink} href="https://linkedin.com/in/candra-ardianto-pd" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.portrait}>
          <Image
            src="/hero-portrait.webp"
            alt="Candra Ardianto"
            fill
            sizes="(max-width: 432px) calc(100vw - 40px), (max-width: 720px) 392px, (max-width: 1050px) 38vw, 392px"
            priority
          />
        </div>
      </div>

      <dl className={styles.stats}>
        {stats.map(({ val, label }) => (
          <div className={styles.stat} key={label}>
            <dt>{label}</dt>
            <dd>{val}</dd>
          </div>
        ))}
      </dl>

      <div role="region" id="projects" className={styles.projectSection} aria-labelledby="projects-title">
        <h2 id="projects-title">Selected projects</h2>
        <ul className={styles.projects}>
          {projects.map(({ name, href, icon }) => (
            <li key={name}>
              <a className={styles.project} href={href} target="_blank" rel="noopener noreferrer">
                <Image src={icon} width={32} height={32} alt="" />
                <span>{name}</span>
                <span className={styles.projectArrow} aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
