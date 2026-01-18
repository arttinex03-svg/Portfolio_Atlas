import { Building2, GraduationCap, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    period: "Late 2025 – Present",
    title: "Founder / Creative Lead",
    company: "KORVN",
    description:
      "Currently running my own creative agency, KORVN, providing end-to-end services including video editing, graphic design, and SEO. Managing client projects, creative direction, and production workflows while delivering scalable digital solutions for brands and businesses.",
    tags: ["Full-Service Agency", "Creative Direction", "Digital Solutions"],
    icon: Building2,
    side: "left",
  },
  {
    period: "2024 – 2025",
    title: "Video Editor & Motion Graphics Designer",
    company: "Local Creative Agency",
    description:
      "Worked with a local creative agency, delivering video editing and motion graphics solutions for social media, marketing campaigns, and branded content. Gained hands-on experience with client requirements, deadlines, and collaborative production environments.",
    tags: ["Social Media Content", "Marketing Campaigns", "Motion Graphics"],
    icon: Briefcase,
    side: "right",
  },
  {
    period: "2024",
    title: "Training & Skill Development",
    company: "Digital Dropout",
    description:
      "Completed professional training under the mentorship of industry experts, mastering advanced video editing techniques, color grading, motion graphics, and content creation strategies for modern digital platforms.",
    tags: ["Professional Training", "Skill Development", "Industry Standards"],
    icon: GraduationCap,
    side: "left",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">EXPERIENCE</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            My Professional <span className="italic text-gold">Journey</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Years of experience crafting visual stories for brands and creators across various industries.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-border hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    exp.side === "right" ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div className="md:w-1/2">
                    <div className="glass-card p-6">
                      <div className="flex items-start gap-4">
                        <div className="icon-box shrink-0">
                          <Icon size={24} />
                        </div>
                        <div>
                          <p className="font-display italic text-gold text-sm">
                            {exp.period}
                          </p>
                          <h3 className="font-display text-xl text-foreground mt-1">
                            {exp.title}
                          </h3>
                          <p className="text-muted-foreground text-sm">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="skill-tag text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-8 hidden md:block">
                    <div className="w-4 h-4 rounded-full bg-gold border-4 border-background" />
                  </div>

                  {/* Spacer for other side */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
