import { Check, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "$50",
    period: "/per project",
    description: "Great for quick edits and simple projects",
    features: [
      "Up to 1 minutes of edited content",
      "Basic color correction",
      "Background music",
      "1 revision round",
      "1-day delivery",
      "1080p export",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Standard",
    price: "$100",
    period: "/per project",
    description: "Perfect for quality content with more flexibility",
    features: [
      "Up to 5 minutes of edited content",
      "Color grading",
      "Motion graphics & text",
      "Custom transitions",
      "Sound design",
      "3 revision rounds",
      "2-3 day delivery",
      "4K export",
    ],
    cta: "Go Standard",
    featured: true,
  },
  {
    name: "Premium",
    price: "$150",
    period: "/per project",
    description: "Complete package for professional results",
    features: [
      "Up to 10 minutes of edited content",
      "Cinematic color grading",
      "Custom motion graphics",
      "Full audio production",
      "5 revision rounds",
      "2-5 day delivery",
      "4K export",
      "Bonus thumbnail",
    ],
    cta: "Go Premium",
    featured: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">PRICING</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Choose Your <span className="italic text-gold">Package</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Transparent pricing with no hidden fees. Select the package that fits your project needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative glass-card p-8 flex flex-col ${
                plan.featured ? "border-primary/50 scale-105 z-10" : ""
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gold text-accent-foreground rounded-full text-sm font-semibold">
                    <Sparkles size={14} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-display text-2xl text-foreground">
                  {plan.name}
                </h3>
                <div className="mt-4">
                  <span className="stat-number text-4xl">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-muted-foreground text-sm mt-3">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={18} className="text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <button
                  onClick={() => {
                    const packageValue = plan.name.toLowerCase();
                    window.dispatchEvent(new CustomEvent('selectPackage', { detail: packageValue }));
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-3 rounded-full font-medium transition-colors backdrop-blur-md ${
                    plan.featured
                      ? "bg-gold/90 text-accent-foreground hover:bg-gold border border-gold/50"
                      : "bg-white/10 text-foreground hover:bg-white/20 border border-white/20"
                  }`}
                >
                  {plan.featured && <Zap size={16} className="inline mr-2" />}
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8">
          Need a custom package?{" "}
          <a href="#contact" className="text-primary hover:underline">
            Contact me
          </a>{" "}
          for a personalized quote.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
