import {
  Film,
  Smartphone,
  Sparkles,
  LayoutGrid,
  Youtube,
  Mic,
  PenTool,
  Image,
  Palette,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Film,
    title: "Video Editing",
    description:
      "Professional editing that transforms your raw footage into polished, engaging content with seamless transitions and color grading.",
    tags: ["Color Grading", "Sound Design", "Visual Effects"],
  },
  {
    icon: Smartphone,
    title: "Short-Form Content",
    description:
      "Scroll-stopping Reels, TikToks, and Shorts optimized for maximum engagement and viral potential.",
    tags: ["Trending Formats", "Platform Optimization", "Hook-Driven Edits"],
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    description:
      "Custom animations, intros, lower thirds, and visual effects that elevate your brand's visual identity.",
    tags: ["Logo Animations", "Kinetic Typography", "Custom Transitions"],
  },
  {
    icon: LayoutGrid,
    title: "UGC Ads",
    description:
      "High-converting user-generated content ads designed to drive sales and maximize ROAS for e-commerce brands.",
    tags: ["Ad Optimization", "A/B Variants", "Platform-Specific"],
  },
  {
    icon: Youtube,
    title: "YouTube Editing",
    description:
      "Long-form content editing with attention-grabbing thumbnails, strategic pacing, and retention-focused techniques.",
    tags: ["Retention Editing", "Chapter Markers", "End Screens"],
  },
  {
    icon: Mic,
    title: "Podcast & Talking Head",
    description:
      "Clean, professional edits for podcasts and talking-head videos with seamless cuts and enhanced audio.",
    tags: ["Multi-Cam Editing", "Audio Enhancement", "Clip Highlights"],
  },
  {
    icon: PenTool,
    title: "Logo Design",
    description:
      "Memorable, versatile logo designs that capture your brand's essence and leave a lasting impression.",
    tags: ["Brand Identity", "Vector Design", "Multiple Formats"],
  },
  {
    icon: Image,
    title: "Thumbnail Design",
    description:
      "Eye-catching thumbnails that boost click-through rates and make your content stand out in the feed.",
    tags: ["CTR Optimization", "A/B Testing", "Brand Consistency"],
  },
  {
    icon: Palette,
    title: "Graphics Design",
    description:
      "Stunning visual assets including social media graphics, banners, and promotional materials.",
    tags: ["Social Media", "Print Ready", "Brand Guidelines"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">SERVICES</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            What I <span className="italic text-gold">Offer</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Comprehensive video editing services tailored to your needs, from short-form content to full production.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 hover:border-primary/50 transition-colors group"
              >
                <div className="icon-box mb-6 group-hover:animate-pulse-glow transition-all">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="skill-tag text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
