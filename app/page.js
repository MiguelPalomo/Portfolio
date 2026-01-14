import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Miguel - Creative Developer",
  description: "Personal portfolio of Miguel, a developer building apps for web and mobile.",
};

export default function Home() {
  return (
    <div className={styles.main}>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Hello, I&apos;m Miguel.
        </h1>
        <p className={styles.subtitle}>
          I build high-quality web and mobile applications with a focus on user experience and performance.
        </p>
        <Link href="#projects" className={styles.ctaButton}>
          View My Work
        </Link>
      </section>

      <section id="projects" className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Projects</h2>
        <div className={styles.grid}>
          {/* Example Project 1 */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Google Play App</h3>
            <p className={styles.cardDesc}>
              A mobile application available on the Google Play Store.
              Focused on privacy and seamless functionality.
            </p>
            <div style={{ marginTop: '1rem' }}>
              <Link href="/privacy-policy" style={{ color: '#007cf0', textDecoration: 'none' }}>
                privacy policy &rarr;
              </Link>
            </div>
          </div>

          {/* Example Project 2 */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Personal Portfolio</h3>
            <p className={styles.cardDesc}>
              This website! Built with Next.js and custom CSS to showcase my work.
            </p>
          </div>

          {/* Example Project 3 */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>E-Commerce Platform</h3>
            <p className={styles.cardDesc}>
              Full-stack e-commerce solution with real-time inventory and payments.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
          <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
            I&apos;m currently open for new opportunities. Whether you have a question or just want to say hi,
            feel free to reach out!
          </p>
          <a href="mailto:contact@example.com" className={styles.ctaButton}>
            Say Hello
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Miguel. All Rights Reserved.</p>
        <div className={styles.footerLinks}>
          <Link href="/privacy-policy" className={styles.link}>
            Privacy Policy
          </Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.link}>
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.link}>
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
