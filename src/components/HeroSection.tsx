import { Play, Sparkles, Monitor, Zap } from "lucide-react";
import { motion, animate } from "framer-motion";
import { useEffect, useState } from "react";
import profilePhoto from "@/assets/profile-photo.png";

// ============ AVAILABILITY CONFIG ============
// Set to true when available for projects, false when not
const isAvailable = true;
// =============================================

const skills = [
  "Reels & TikTok",
  "YouTube Long-Form",
  "UGC Ads",
  "Motion Graphics",
  "Color Grading",
  "Sound Design",
  "+4 more",
];

const stats = [
  { number: 50, suffix: "+", label: "PROJECTS" },
  { number: 1.5, suffix: "+", label: "YEARS", decimals: 1 },
  { number: 10, suffix: "M+", label: "VIEWS" },
];

const CountingNumber = ({ 
  value, 
  suffix = "", 
  decimals = 0 
}: { 
  value: number; 
  suffix?: string; 
  decimals?: number;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;
    
    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(latest);
      },
      onComplete: () => {
        setHasAnimated(true);
      }
    });

    return () => controls.stop();
  }, [value, hasAnimated]);

  return (
    <span>
      {decimals > 0 ? displayValue.toFixed(decimals) : Math.floor(displayValue)}
      {suffix}
    </span>
  );
};

const HeroSection = () => {
  return (
    <section className="min-h-screen pt-20 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative glass-card p-4 rounded-2xl max-w-md mx-auto lg:mx-0">
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={profilePhoto}
                  alt="Md Shiful Islam"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
                
                {/* Floating icons - on top of image */}
                <motion.div
                  animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-4 right-4 z-10 w-14 h-14 rounded-xl bg-primary/40 backdrop-blur-md border border-primary/50 flex items-center justify-center text-white shadow-lg shadow-primary/30"
                >
                  <Sparkles size={28} />
                </motion.div>
                <motion.div
                  animate={{ y: [8, -8, 8], rotate: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="absolute top-24 left-4 z-10 w-12 h-12 rounded-xl bg-secondary/60 backdrop-blur-md border border-border flex items-center justify-center text-primary shadow-lg"
                >
                  <Monitor size={24} />
                </motion.div>
                <motion.div
                  animate={{ y: [-8, 8, -8], scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute top-1/2 right-4 z-10 w-12 h-12 rounded-xl bg-gold/50 backdrop-blur-md border border-gold/60 flex items-center justify-center text-white shadow-lg shadow-gold/30"
                >
                  <Zap size={24} />
                </motion.div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-6">
                  <p className="font-display italic text-gold text-sm">Hello, I'm</p>
                  <h2 className="font-display text-3xl text-foreground mt-1">
                    Md Shiful Islam
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    Professional Video Editor & Designer
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${
              isAvailable 
                ? "bg-green-500/10 border-green-500/30" 
                : "bg-red-500/10 border-red-500/30"
            }`}>
              <span className={`w-2 h-2 rounded-full animate-pulse ${
                isAvailable ? "bg-green-500" : "bg-red-500"
              }`} />
              <span className={`text-sm font-medium ${
                isAvailable ? "text-green-500" : "text-red-500"
              }`}>
                {isAvailable ? "Available for Projects" : "Currently Unavailable"}
              </span>
            </div>

            <div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
                Crafting{" "}
                <span className="italic text-gold">Visual</span>
                <br />
                <span className="italic text-gold">Masterpieces</span>
              </h1>
              <p className="text-muted-foreground mt-6 text-lg leading-relaxed max-w-xl">
                With over 1.5 years of experience, I transform raw footage into
                compelling visual stories. From viral Instagram content to
                cinematic YouTube productions, every project receives meticulous
                attention to creativity, precision, and storytelling.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex-1 glass-card p-4 text-center"
                >
                  <div className="stat-number">
                    <CountingNumber 
                      value={stat.number} 
                      suffix={stat.suffix} 
                      decimals={stat.decimals || 0} 
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                <Play size={18} />
                View My Work
              </button>
              <button 
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 border border-border rounded-full font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Get in Touch
              </button>
            </div>

            {/* Skills */}
            <div>
              <p className="text-sm text-foreground mb-3">
                What I <span className="italic text-gold">Specialize</span> In
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
