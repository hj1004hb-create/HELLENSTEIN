import Link from "next/link";
import styles from "./Footer.module.css";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Bedding", href: "/shop/bedding" },
      { label: "Pillows", href: "/shop/pillows" },
      { label: "Hotel Collection", href: "/shop/hotel" },
      { label: "AI Sleep Curator", href: "/curator" },
    ],
  },
  {
    title: "Brand",
    links: [
      { label: "Our Story", href: "/brand" },
      { label: "Craftsmanship", href: "/brand/craft" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Shipping & Care", href: "/library/care" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {COLUMNS.map((col) => (
            <div key={col.title} className={styles.column}>
              <h3 className={styles.columnTitle}>{col.title}</h3>
              <ul className={styles.links}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>© HELLENSTEIN. Sleep as Art.</p>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <span className={styles.dot} />
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
