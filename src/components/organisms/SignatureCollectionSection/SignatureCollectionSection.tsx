"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SIGNATURE_PRODUCTS } from "@/lib/mockProducts";
import type { Product } from "@/lib/mockProducts";
import styles from "./SignatureCollectionSection.module.css";

function formatPrice(n: number) {
  return new Intl.NumberFormat("ko-KR").format(n) + "원";
}

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/shop/${product.id}`} className={styles.cardLink}>
        <div className={styles.imageWrap}>
          {imgError ? (
            <div
              className={styles.imagePlaceholder}
              aria-label={product.name}
              style={{
                background: "linear-gradient(145deg, #f0ede8 0%, #d4cdc5 100%)",
              }}
            />
          ) : (
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={500}
              className={styles.image}
              sizes="(max-width: 767px) 75vw, 400px"
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <div className={styles.info}>
          <span className={styles.nameEn}>{product.nameEn}</span>
          <span className={styles.price}>{formatPrice(product.price)}</span>
        </div>
      </Link>
    </motion.div>
  );
}

export function SignatureCollectionSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className={styles.section} aria-labelledby="collection-heading">
      <div className={styles.header}>
        <motion.h2
          id="collection-heading"
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The Hotel Collection
        </motion.h2>
        <p className={styles.subtitle}>시그니처 컬렉션</p>
      </div>

      <div className={styles.scrollWrap} ref={scrollRef}>
        <div className={styles.track}>
          {SIGNATURE_PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
