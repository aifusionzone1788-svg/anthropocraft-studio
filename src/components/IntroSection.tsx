import React from 'react';
import { useStudio } from '../context/StudioContext';
import { StarSparkle, CornerCrosshairs } from './DecorativeElements';
import { StudioLogo } from './StudioLogo';
import { ArtworkCard } from './ArtworkCard';
import { ArrowRight } from 'lucide-react';
import { HeadingReveal, FadeUp } from './ScrollReveal';
import { motion } from 'motion/react';

export const IntroSection: React.FC = () => {
  const { studioConfig, artworks, setActivePage } = useStudio();

  // Signature featured piece (excluding avatar-paragraph, architecture-21, and gallery-only additions from front page)
  const featuredArt = artworks.find(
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
  ) || artworks[0];

  return (
    <section className="relative border-t border-white/10 bg-[#050505] px-6 sm:px-8 lg:px-12 py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Label */}
        <FadeUp delay={0} yOffset={12}>
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.3em] text-[#C5A059] uppercase mb-8">
            <StarSparkle size="xs" variant="gold" />
            <span>SECTION 01 // INTRODUCTION</span>
          </div>
        </FadeUp>

        {/* Asymmetrical Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left / Main Typography Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1">
              <HeadingReveal
                as="h2"
                text="WELCOME TO"
                className="font-display text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-zinc-500"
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
            </div>

            <div className="h-[2px] w-16 bg-[#C5A059] my-4" />

            <FadeUp delay={0.1} yOffset={16}>
              <div className="border-l-2 border-[#C5A059] pl-5">
                <p className="text-sm sm:text-base text-[#F5F5F5]/90 font-light leading-relaxed max-w-xl">
                  {studioConfig.welcomeIntro}
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.2} yOffset={14}>
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <StarSparkle size="xs" variant="gold" />
                  <span>ORIGINAL CHARACTERS</span>
                </div>
                <div className="flex items-center gap-2">
                  <StarSparkle size="xs" variant="gold" />
                  <span>BESPOKE COMMISSIONS</span>
                </div>
                <div className="flex items-center gap-2">
                  <StarSparkle size="xs" variant="gold" />
                  <span>CHARACTER REFERENCE SHEETS</span>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.25} yOffset={14}>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setActivePage('gallery')}
                  className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-[0.2em] uppercase text-[#F5F5F5] hover:text-[#C5A059] group cursor-pointer"
                >
                  <span>BROWSE RECENT WORKS</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                </button>
              </div>
            </FadeUp>
          </div>

          {/* Right / Editorial Image or Placeholder Frame */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 relative will-change-transform"
          >
            <div className="relative border border-white/10 bg-[#0c0c0c] p-3 sm:p-4">
              <CornerCrosshairs color="border-[#C5A059]/40" />

              {featuredArt ? (
                <div>
                  <ArtworkCard artwork={featuredArt} showActions={false} />
                  <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 px-1">
                    <span className="text-zinc-400">SIGNATURE ATELIER SHOWCASE</span>
                    <span className="text-[#C5A059]">✦ ORIGINAL ARTWORK</span>
                  </div>
                </div>
              ) : (
                <div className="py-12 px-6 text-center flex flex-col items-center justify-center space-y-4 min-h-[360px]">
                  <StudioLogo
                    className="w-20 h-20 rounded-xs shadow-[0_0_25px_rgba(197,160,89,0.15)]"
                    alt="AnthroCraft Studio Emblem"
                  />
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono tracking-[0.25em] text-[#C5A059] uppercase">
                      ATELIER ARCHIVE INITIALIZED
                    </div>
                    <div className="font-display text-sm font-bold tracking-wider uppercase text-[#F5F5F5]">
                      AWAITING RECENT ORIGINAL WORKS
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 font-light max-w-xs leading-relaxed">
                    The showcase archive is primed. Commission releases and character studies will be published here upon completion.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActivePage('rates')}
                      className="inline-flex items-center gap-2 border border-[#C5A059]/50 bg-[#C5A059]/10 text-[#C5A059] px-4 py-2 text-[10px] font-display font-bold tracking-widest uppercase hover:bg-[#C5A059] hover:text-[#050505] transition-colors cursor-pointer"
                    >
                      <span>VIEW COMMISSION RATES</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

