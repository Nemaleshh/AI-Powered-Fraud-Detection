import { motion } from "framer-motion";
import { Smartphone, ScanFace, Globe, FileCheck, AlertTriangle, BarChart3 } from "lucide-react";

const features = [
  {
    icon: ScanFace,
    title: "Deepfake Verification",
    description: "Advanced AI analysis to detect manipulated videos and synthetic media used in financial scams.",
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "iOS & Android apps for on-the-go protection. Scan QR codes, verify claims, and receive instant alerts.",
  },
  {
    icon: Globe,
    title: "Website Scanner",
    description: "Instantly analyze any website for fraud indicators, fake credentials, and phishing attempts.",
  },
  {
    icon: FileCheck,
    title: "Document Verification",
    description: "AI-powered verification of regulatory letters, certificates, and official documents.",
  },
  {
    icon: AlertTriangle,
    title: "Scam Database",
    description: "Comprehensive database of known scams, fraudsters, and suspicious entities updated in real-time.",
  },
  {
    icon: BarChart3,
    title: "Risk Analytics",
    description: "Advanced analytics and risk scoring to help you make informed investment decisions.",
  },
];

const Features = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="features">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[128px]" />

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
            Platform Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Complete <span className="text-gradient">Protection Suite</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to stay protected from financial fraud in the digital age.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl border border-border bg-card/30 backdrop-blur-sm hover:bg-card/60 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
