import React from 'react';
import { motion } from 'motion/react';
import { Gift, Heart, Cake, Gem, Users, PawPrint, Briefcase, Trophy, ArrowUpRight } from 'lucide-react';
import { GIFT_MOMENTS, GiftMoment, BRAND_CONTACTS, IMAGES } from '../data/chibiData';
import blackRed from '../assets/instagram/couple-black-red-florals.jpg';

// photo and crop focus for each occasion
const PHOTOS: Record<string, [string, string]> = {
  birthday: [IMAGES.familyPortrait, 'center'],
  anniversary: [blackRed, 'center 55%'],
  wedding: [IMAGES.couples, 'center'],
  friendship: [IMAGES.hero, 'center'],
  'pet-lovers': [IMAGES.petCompanion, 'center'],
  graduation: [IMAGES.workspace, '75% center'],
  'special-moments': [IMAGES.giftBox, 'center'],
};

export const GiftSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cake':
        return Cake;
      case 'Heart':
        return Heart;
      case 'Gem':
        return Gem;
      case 'Users':
        return Users;
      case 'PawPrint':
        return PawPrint;
      case 'Briefcase':
        return Briefcase;
      case 'Trophy':
        return Trophy;
      default:
        return Gift;
    }
  };

  const handleMomentSelect = (moment: GiftMoment) => {
    const text = encodeURIComponent(
      `Hello Chibs & Co.! I am looking for a special gift for an upcoming "${moment.title}". Could we discuss ideas for a custom Sweet Chibi?`
    );
    window.open(`https://wa.me/${BRAND_CONTACTS.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="gift-ideas" className="py-20 sm:py-28 bg-[#F6F1EA] border-b border-[#E8E1D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-14"
        >
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#7D2235] block mb-2">
            Thoughtful Gifting
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#101B2B] font-normal tracking-tight mb-4 text-balance">
            A Gift That Feels Personal.
          </h2>
          <p className="text-base sm:text-lg text-[#3E4A5B] font-light leading-relaxed">
            Looking for something more meaningful than an ordinary gift? Turn a person, couple, family or beloved pet into a little wooden keepsake.
          </p>
        </motion.div>

        {/* Photo cards: the first is double width so seven fill the grid evenly */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GIFT_MOMENTS.map((moment, idx) => {
            const Icon = getIcon(moment.icon);
            const [photo, position] = PHOTOS[moment.id] ?? [IMAGES.hero, 'center'];
            return (
              <button
                type="button"
                key={moment.id}
                onClick={() => handleMomentSelect(moment)}
                className={`gift-card group relative block text-left h-[440px] rounded-3xl cursor-pointer ${idx === 0 ? 'sm:col-span-2' : ''}`}
              >
                <span
                  className="absolute inset-0 overflow-hidden rounded-3xl bg-[#101B2B] shadow-md group-hover:shadow-2xl"
                >
                  <img
                    src={photo}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: position }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 group-focus-visible:scale-110 transition-[scale] duration-700 ease-out"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#101B2B] from-10% via-[#101B2B]/75 via-35% to-transparent to-65%" />

                  <span className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-full bg-white text-[#7D2235] flex items-center justify-center shrink-0 group-hover:bg-[#7D2235] group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#101B2B] bg-white/90 rounded-full px-3 py-1">
                      {moment.popularFor}
                    </span>
                  </span>

                  <span className="absolute inset-x-0 bottom-0 p-6 block text-white">
                    <span className="block font-serif text-xl font-medium mb-2">{moment.title}</span>
                    <span className="block text-sm text-white/85 font-light leading-relaxed mb-4">{moment.description}</span>
                    <span className="flex items-center justify-between border-t border-white/25 pt-3 text-xs font-medium">
                      Request for this occasion
                      <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white group-hover:text-[#101B2B] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
