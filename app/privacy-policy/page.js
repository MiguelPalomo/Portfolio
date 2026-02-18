import styles from './privacy.module.css';
import Link from 'next/link';

export const metadata = {
    title: 'PIXEL HEADS - Privacy Policy',
    description: 'Privacy Policy for PIXEL HEADS. Miguel Palomo',
};

export default function PrivacyPolicy() {
    return (
        <div className={styles.container}>
            <Link href="/" className={styles.backLink}>
                ← Back to Portfolio
            </Link>

            <h1 className={styles.title}>PIXEL HEADS - Privacy Policy - Miguel Palomo</h1>

            <div className={styles.section}>
                <h2 className={styles.heading}>1. Safety Warning</h2>
                <p className={styles.text}>
                    This is a physical game. Move with caution. The developer is not responsible for injuries or damage to devices/surroundings.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.heading}>2. Privacy Policy</h2>
                <p className={styles.text}>
                    We do not collect personal data. All game data and custom decks are stored locally on your device.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.heading}>3. Premium Features</h2>
                <p className={styles.text}>
                    Purchases are processed securely by the App Store/Google Play. Pro access unlocks all categories and unlimited custom decks.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.heading}>4. User Content</h2>
                <p className={styles.text}>
                    You are responsible for the content of your custom decks. Do not create offensive or illegal content.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.heading}>Contact Us</h2>
                <p className={styles.text}>
                    If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.
                </p>
            </div>
        </div>
    );
}
