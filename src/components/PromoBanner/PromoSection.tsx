// components/Home/promo/PromoSection.tsx
import React from "react";
import { motion } from "framer-motion";
import { useLaunch } from "../../hooks/launches/useLaunch";
import PromoBackground from "./PromoBackground";
import PromoContent from "./PromoContent";
import PromoImage from "./PromoImage";

const PromoSection: React.FC = () => {
  const { launch, isLoading } = useLaunch();

  if (isLoading) {
    return (
      <section className="relative w-full overflow-hidden py-24 sm:py-28">
        <PromoBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="h-96 animate-pulse bg-white/5 rounded-2xl" />
          <div className="h-96 animate-pulse bg-white/5 rounded-2xl" />
        </div>
      </section>
    );
  }

  if (!launch) return null;

  return (
    <motion.section
      className="relative w-full overflow-hidden py-24 sm:py-28"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
    >
      <PromoBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <PromoContent
          targetDate={new Date(launch.launches_at)}
          title={launch.title}
          subtitle={launch.subtitle ?? ""}
          description={launch.description}
          ctaText={launch.cta_text}
          ctaUrl={launch.cta_url}
        />

        <PromoImage
          image={
            launch.hero_image ??
            launch.product?.featured_image?.image_url ??
            null
          }
          productName={launch.product?.name}
          price={launch.product?.selling_price}
          rating={launch.product?.rating}
          alt={launch.product?.name ?? launch.title}
        />
      </div>
    </motion.section>
  );
};

export default PromoSection;
