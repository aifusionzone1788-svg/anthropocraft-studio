import React from 'react';
import { useStudio } from '../context/StudioContext';
import { StarSparkle, CornerCrosshairs } from './DecorativeElements';
import { StudioLogo } from './StudioLogo';
import { ArtworkCard } from './ArtworkCard';
import { HeadingReveal, FadeUp } from './ScrollReveal';
import { motion } from 'motion/react';
import { OrganicBreathing } from './OrganicBreathing';

export const AboutSection: React.FC = () => {
  const { studioConfig, artworks } = useStudio();

  // Highlight studio character study piece (excluding avatar-paragraph, architecture-21, and gallery-only additions from front page)
  const eligibleArt = artworks.filter(
    (art) =>
      art.id !== 'art-vtuber-avatar-paragraph' &&
      art.id !== 'art-vtuber-architecture-21' &&
      art.id !== 'art-vtuber-zenifox-folder' &&
      art.id !== 'art-vtuber-live2d-video-rig-4' &&
      art.id !== 'art-anthro-refsheet-pepper' &&
      art.id !== 'art-anthro-owl-expressions-26' &&
      !art.imageUrl.includes('your-paragraph-text') &&
      !art.imageUrl.includes('anthropocraftstudio-21') &&
      !art.imageUrl.includes('058472394cff9d429c59e769') &&
      !art.imageUrl.includes('b2728623affa4b298dd0bf17') &&
      !art.imageUrl.includes('49ae08e06690c510e0918cc5')
  );
  const aboutArt = eligibleArt[1] || eligibleArt[0] || artworks[0];

  return (
    <section
      id="about-section"
      className="relative border-t border-white/10 bg-[#050505] px-6 sm:px-8 lg:px-12 py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Label */}
        <FadeUp delay={0} yOffset={12}>
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.3em] text-[#C5A059] uppercase mb-6">
            <StarSparkle size="xs" variant="gold" />
            <span>SECTION 02 // STUDIO IDENTITY</span>
          </div>
        </FadeUp>

        {/* Top Editorial Heading */}
        <div className="mb-14 max-w-3xl">
          <HeadingReveal
            as="h2"
            text="ABOUT"
            className="font-display text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-zinc-500 mb-2"
            startTracking="0.45em"
            endTracking="0.3em"
            glow={true}
          />
          <HeadingReveal
            as="h3"
            text="ANTHROPOCRAFT STUDIO"
            className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-[42px] lg:text-[40px] xl:text-[46px] font-black uppercase text-[#F5F5F5] leading-[1.05]"
            startTracking="0.08em"
            endTracking="-0.02em"
            glow={true}
          />
          <FadeUp delay={0.15} yOffset={16}>
            <div className="border-l-2 border-[#C5A059] pl-5 mt-6">
              <p className="text-sm sm:text-base text-[#F5F5F5]/90 font-light leading-relaxed">
                {studioConfig.aboutBody}
              </p>
            </div>
          </FadeUp>
        </div>

        {/* Asymmetrical Grid: 3 Pillars + Optional Artwork Placement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 3 Editorial Pillars */}
          <div className="lg:col-span-7 space-y-6">
            {studioConfig.aboutPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative border border-white/10 bg-[#0c0c0c] p-6 sm:p-7 transition-all duration-300 hover:border-[#C5A059]/60 will-change-transform"
              >
                <CornerCrosshairs color="border-zinc-800 group-hover:border-[#C5A059]/40" />
                <div className="flex items-start gap-4">
                  <span className="font-mono text-sm font-bold text-[#C5A059] tracking-widest pt-1">
                    0{idx + 1}
                  </span>
                  <div className="space-y-2">
                    <h4 className="font-display text-base sm:text-lg font-bold tracking-wider uppercase text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Studio Editorial Canvas Frame / Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 relative will-change-transform"
          >
            <div className="relative border border-white/10 bg-[#0c0c0c] p-3 sm:p-4">
              <CornerCrosshairs color="border-[#C5A059]/40" />

              {aboutArt ? (
                <OrganicBreathing duration={5.5} scaleAmount={1.015} floatY={-3}>
                  <ArtworkCard artwork={aboutArt} showActions={false} />
                </OrganicBreathing>
              ) : (
                <div className="py-12 px-6 text-center flex flex-col items-center justify-center space-y-4 min-h-[320px]">
                  <StudioLogo
                    className="w-16 h-16 rounded-xs shadow-[0_0_20px_rgba(197,160,89,0.12)]"
                    alt="AnthroCraft Emblem"
                  />
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono tracking-[0.25em] text-[#C5A059] uppercase">
                      STUDIO PHILOSOPHY & CRAFT
                    </div>
                    <div className="font-display text-sm font-bold tracking-wider uppercase text-[#F5F5F5]">
                      BESPOKE CHARACTER ARTISTRY
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 font-light max-w-xs leading-relaxed">
                    Every piece is rendered with dedication to expressive emotion, anatomical silhouette, and dynamic narrative depth.
                  </p>
                </div>
              )}

              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 px-1">
                <span>CANVAS REF // ABOUT-02</span>
                <span className="text-[#C5A059]">✦ DISCIPLINE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

