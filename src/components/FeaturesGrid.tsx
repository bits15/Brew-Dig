import React from 'react';
import { HardHat, Coffee, Gamepad2, Users } from 'lucide-react';

interface FeaturesGridProps {
  onSelectFeature?: (featureKey: string) => void;
}

export const FeaturesGrid: React.FC<FeaturesGridProps> = ({ onSelectFeature }) => {
  const features = [
    {
      id: 'construction',
      icon: HardHat,
      title: 'LIVE CONSTRUCTION PLAY',
      description: 'Watch excavators, backhoes and sand trucks at work in our indoor glass pit arena.',
    },
    {
      id: 'coffee',
      icon: Coffee,
      title: 'PREMIUM COFFEE & FOOD',
      description: 'Handcrafted espresso coffee, artisanal pastries, and delicious meals for the whole family.',
    },
    {
      id: 'gaming',
      icon: Gamepad2,
      title: 'GAMING ZONE',
      description: 'Console fighting games, high-refresh PC rigs, and retro arcades behind the café.',
    },
    {
      id: 'family',
      icon: Users,
      title: 'FAMILY FRIENDLY',
      description: 'A fun and unique experience for kids, parents, gamers, and construction enthusiasts.',
    },
  ];

  return (
    <section className="bg-black py-10 px-6 border-y border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div
              key={feature.id}
              onClick={() => onSelectFeature?.(feature.id)}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
              id={`feature-card-${feature.id}`}
            >
              <div className="bg-[#E6A817]/10 p-3 rounded-lg border border-[#E6A817]/20 group-hover:bg-[#E6A817]/20 transition-colors flex-shrink-0">
                <IconComponent className="w-7 h-7 text-[#E6A817]" />
              </div>
              <div>
                <h3 className="text-[#E6A817] font-extrabold uppercase text-xs sm:text-sm tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
