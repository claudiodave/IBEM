import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const areas = [
  ['🫀', 'Cardiovascular', 'Chest pain, dysrhythmias, acute heart failure'],
  ['🫁', 'Respiratory', 'Dyspnoea, asthma, COPD, pulmonary embolism'],
  ['🚑', 'Resuscitation & critical care', 'Cardiac arrest, shock, airway, ventilation'],
  ['🧠', 'Neurology', 'Stroke, seizures, headache, altered consciousness'],
  ['🦠', 'Infection & sepsis', 'Sepsis, meningitis, cellulitis, fever'],
  ['🩻', 'Trauma', 'Major trauma, head injury, burns, fractures'],
  ['🧪', 'Toxicology', 'Overdose, poisoning, antidotes, envenomation'],
  ['🩺', 'Procedures', 'Sedation, vascular access, airway procedures']
];

export default function Home() {
  return (
    <Layout title="Home" description="Open-access emergency medicine reference">
      <main>
        <header className={styles.hero}>
          <div className="container">
            <p className={styles.eyebrow}>OPEN-ACCESS • CLINICIAN-LED • EVIDENCE-INFORMED</p>
            <h1>Internet Book of<br/><span>Emergency Medicine</span></h1>
            <p className={styles.subtitle}>
              A practical, searchable reference for doctors working in emergency departments.
            </p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/library/introduction">Explore the library</Link>
              <Link className="button button--outline button--secondary button--lg" to="/library/editorial-policy">Editorial standards</Link>
            </div>
            <p className={styles.notice}>
              Educational resource in development. Content must be independently reviewed and checked against current local guidance before clinical use.
            </p>
          </div>
        </header>
        <section className="container margin-vert--xl">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>THE CLINICAL LIBRARY</p>
            <h2>Browse by clinical area</h2>
            <p>Organised around the problems and decisions encountered in emergency care.</p>
          </div>
          <div className={styles.grid}>
            {areas.map(([icon, title, description]) => (
              <Link className={styles.areaCard} to="/library/introduction" key={title}>
                <span className={styles.areaIcon}>{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className={styles.band}>
          <div className="container">
            <h2>Built to be useful at the bedside</h2>
            <div className={styles.features}>
              <div><strong>Structured topics</strong><p>Consistent assessment, investigations, management and disposition sections.</p></div>
              <div><strong>Transparent evidence</strong><p>References, review dates, authorship and clear evidence limitations.</p></div>
              <div><strong>Open collaboration</strong><p>A version-controlled project designed for clinician contributors.</p></div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
