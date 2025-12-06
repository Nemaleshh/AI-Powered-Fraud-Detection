import { motion } from "framer-motion";
import { Radar, ScanFace, Bell, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Radar,
    title: "Real-Time Fraud Detection",
    description: "AI models scan websites, social media, and trading platforms to identify fake advisors, apps, and schemes instantly.",
    highlights: ["Live monitoring", "Pattern recognition", "Instant alerts"],
  },
  {
    icon: ScanFace,
    title: "Deepfake & Document Verification",
    description: "Advanced AI verifies authenticity of videos, images, and regulatory letters to prevent manipulation and misinformation.",
    highlights: ["Video analysis", "Image forensics", "Document validation"],
  },
  {
    icon: Bell,
    title: "Smart Alerts Dashboard",
    description: "Instant alerts and reports for investors, regulators, and financial institutions through a user-friendly interface.",
    highlights: ["Custom notifications", "Risk scoring", "Detailed reports"],
  },
];

const Solution = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="solution">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[128px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Solution
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            AI-Powered <span className="text-gradient">Protection Platform</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            A comprehensive AI-driven platform designed to detect, analyze, and prevent FinTech frauds across digital channels — protecting investors, restoring trust, and strengthening financial security.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full p-8 rounded-2xl border border-border bg-card overflow-hidden">
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-[1px] rounded-2xl bg-card" />
                  <div className="absolute inset-0 rounded-2xl gradient-primary opacity-20" />
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-2xl gradient-primary mb-6">
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-4 text-foreground">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {feature.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-center gap-3 text-sm">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
            <div className="p-3 rounded-xl bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">Ready to protect your investments?</p>
              <p className="text-sm text-muted-foreground">Get started with our AI protection platform today.</p>
            </div>
            <Button variant="hero" size="lg">
              Get Started
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solution;
