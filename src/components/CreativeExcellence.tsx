import { Play, Star } from "lucide-react";
import { motion } from "framer-motion";

const CreativeExcellence = () => {
  return (
    <section id="about" className="py-16 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="font-display italic text-gold text-lg mb-4">
            Welcome to my world of
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground">
            Creative
            <br />
            <span className="italic text-gold">Excellence</span>
          </h2>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            I craft compelling visual narratives that captivate audiences and drive results.
            <br />
            From <span className="text-foreground font-medium">short-form virality</span> to{" "}
            <span className="text-foreground font-medium">cinematic productions</span>, your vision becomes reality.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors">
              <Play size={18} />
              Explore Portfolio
            </button>
            <button className="px-6 py-3 border border-border rounded-full font-medium text-foreground hover:bg-secondary transition-colors">
              My Services
            </button>
          </div>

          {/* Featured Review */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 glass-card p-8 max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold text-accent-foreground rounded-full text-sm font-semibold mb-6">
              FEATURED REVIEW
            </div>
            <p className="font-display italic text-lg text-foreground/90 leading-relaxed">
              "Working with KORVN transformed our brand's visual presence. The attention
              to detail and creative vision exceeded all expectations."
            </p>
            <div className="flex justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="text-muted-foreground mt-3">— Shiful Islam, Founder</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CreativeExcellence;
