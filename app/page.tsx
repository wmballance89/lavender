import dynamic from "next/dynamic";
import { Nav } from "@/components/nav/Nav";
import { Hero } from "@/components/hero/Hero";
import { SectionDivider } from "@/components/fx/SectionDivider";
import { LazyParticleField } from "@/components/fx/LazyParticleField";

const IntelligenceStack = dynamic(
  () => import("@/components/stack/IntelligenceStack").then((m) => m.IntelligenceStack),
  { loading: () => <div className="h-screen bg-[var(--color-ink-900)]" /> }
);

const WizardChallenge = dynamic(
  () => import("@/components/game/WizardChallenge").then((m) => m.WizardChallenge),
  { loading: () => <div className="h-[60vh]" /> }
);

const Proof = dynamic(() => import("@/components/proof/Proof").then((m) => m.Proof), {
  loading: () => <div className="h-[60vh]" />,
});

const TwoDoors = dynamic(
  () => import("@/components/doors/TwoDoors").then((m) => m.TwoDoors),
  { loading: () => <div className="h-[60vh]" /> }
);

const LavenderLetter = dynamic(
  () => import("@/components/newsletter/LavenderLetter").then((m) => m.LavenderLetter),
  { loading: () => <div className="h-[40vh]" /> }
);

const Footer = dynamic(() => import("@/components/footer/Footer").then((m) => m.Footer), {
  loading: () => <div className="h-32" />,
});

export default function Page() {
  return (
    <>
      <LazyParticleField />
      <Nav />
      <main>
        <Hero />
        <SectionDivider tone="parchment" />
        <IntelligenceStack />
        <WizardChallenge />
        <SectionDivider tone="parchment" />
        <Proof />
        <TwoDoors />
        <LavenderLetter />
      </main>
      <Footer />
    </>
  );
}
