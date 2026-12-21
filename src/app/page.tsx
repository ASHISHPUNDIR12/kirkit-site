import QRCode from "qrcode";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TickerMarquee } from "@/components/TickerMarquee";
import { LiveScorerDemo } from "@/components/LiveScorerDemo";
import { BentoFeatures } from "@/components/BentoFeatures";
import { AnalyticsShowcase } from "@/components/AnalyticsShowcase";
import { CareerSpotlight } from "@/components/CareerSpotlight";
import { HowItWorks } from "@/components/HowItWorks";
import { DownloadSection } from "@/components/DownloadSection";
import { Footer } from "@/components/Footer";
import { DOWNLOAD_URL } from "@/lib/constants";

export default async function Home() {
  const qrSvg = await QRCode.toString(DOWNLOAD_URL, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#102E26",
      light: "#F3F6F4",
    },
  });

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TickerMarquee />
        <LiveScorerDemo />
        <BentoFeatures />
        <AnalyticsShowcase />
        <CareerSpotlight />
        <HowItWorks />
        <DownloadSection qrSvg={qrSvg} />
      </main>
      <Footer />
    </div>
  );
}
