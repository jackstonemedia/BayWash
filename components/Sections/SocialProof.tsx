import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

// Duplicated reviews for better scrolling experience
const reviews = [
  {
    name: "Sarah Jenkins",
    location: "Oakwood Estates",
    text: "My driveway looks brand new! I didn't realize how dirty it was until BayWash Exterior finished.",
    rating: 5
  },
  {
    name: "Mark Thompson",
    location: "Bayside Property Mgmt",
    text: "We use BayWash for all our apartment complexes. They are reliable, professional, and the results speak for themselves.",
    rating: 5
  },
  {
    name: "David Chen",
    location: "Westside Homeowner",
    text: "Excellent soft wash on my roof. Got rid of all the black streaks without damaging the shingles.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    location: "Coastal Villas",
    text: "The team was punctual, professional, and took great care around my garden. Highly recommend!",
    rating: 5
  },
  {
    name: "James Wilson",
    location: "Downtown Retail",
    text: "Our storefront needed a serious cleanup. BayWash Exterior transformed it overnight.",
    rating: 5
  }
];

const SocialProof: React.FC = () => {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-slate-900">
      {/* Background Layers */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
         <div className="absolute inset-0 bg-slate-900 z-0" />
         {/* Main Background Image */}
         <div className="absolute inset-0 bg-cover bg-center z-1" style={{ backgroundImage: "url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1768624230/unnamed_s33jri.jpg)" }} />
        {/* Overlays for readability */}
        <div className="absolute inset-0 bg-slate-900/40 z-3 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/50 to-slate-900 z-3" />
      </div>
      
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight uppercase relative z-10">
                    TRUSTED IN YOUR COMMUNITY
                </h2>
                <p className="text-white max-w-2xl mx-auto text-xl font-normal relative z-10 mb-8">
                    We've built our reputation on reliability, transparency, and outstanding results.
                </p>
            </div>
        </div>

        {/* Carousel Container */}
        <div className="w-full relative py-4">
             
             <div className="flex w-full overflow-hidden">
                {/* Track 1 */}
                <div className="flex shrink-0 gap-6 animate-infinite-scroll pl-6">
                    {reviews.map((review, i) => (
                        <ReviewCard key={`r1-${i}`} review={review} />
                    ))}
                    {reviews.map((review, i) => (
                        <ReviewCard key={`r2-${i}`} review={review} />
                    ))}
                </div>
                 {/* Track 2 (Duplicate for seamless loop) */}
                <div className="flex shrink-0 gap-6 animate-infinite-scroll pl-6" aria-hidden="true">
                    {reviews.map((review, i) => (
                        <ReviewCard key={`r1b-${i}`} review={review} />
                    ))}
                    {reviews.map((review, i) => (
                        <ReviewCard key={`r2b-${i}`} review={review} />
                    ))}
                </div>
             </div>
        </div>
      </div>

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 60s linear infinite;
        }
      `}</style>
    </section>
  );
};

const ReviewCard: React.FC<{ review: typeof reviews[0] }> = ({ review }) => (
    <div className="w-[400px] shrink-0 p-8 rounded-3xl bg-slate-800 border border-slate-700 flex flex-col justify-between h-[280px]">
        <div>
            <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, r) => (
                    <Star key={r} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
            </div>
            <p className="text-white text-lg leading-relaxed mb-6 font-medium line-clamp-3">"{review.text}"</p>
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-black text-lg border border-slate-700">
                {review.name[0]}
            </div>
            <div>
                <p className="text-white font-bold text-base">{review.name}</p>
                <p className="text-white text-xs font-semibold uppercase tracking-wide">{review.location}</p>
            </div>
        </div>
    </div>
);

export default SocialProof;
