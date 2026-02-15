import { HeroSection } from "@/components/organisms/HeroSection";
import { BrandStorySection } from "@/components/organisms/BrandStorySection";
import { SignatureCollectionSection } from "@/components/organisms/SignatureCollectionSection";
import { AICuratorSection } from "@/components/organisms/AICuratorSection";
import { TextureLibrarySection } from "@/components/organisms/TextureLibrarySection";
import { JournalSection } from "@/components/organisms/JournalSection";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main>
        <HeroSection />
        <BrandStorySection />
        <SignatureCollectionSection />
        <AICuratorSection />
        <TextureLibrarySection />
        <JournalSection />
      </main>
    </div>
  );
}
