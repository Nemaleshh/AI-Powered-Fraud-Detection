import { motion } from "framer-motion";
import { Users, TrendingDown, HeartCrack, Video, Database } from "lucide-react";

const challenges = [
  {
    icon: Users,
    title: "Investor Vulnerability",
    description: "Millions of users fall prey to misleading stock tips, Ponzi schemes, and fraudulent intermediaries on social media platforms.",
    color: "text-destructive",
  },
  {
    icon: TrendingDown,
    title: "Market Manipulation",
    description: "Fake news, forged documents, and coordinated pump-and-dump schemes distort stock prices and erode market integrity.",
    color: "text-warning",
  },
  {
    icon: HeartCrack,
    title: "Trust Erosion",
    description: "Increasing scams reduce investor confidence and slow FinTech adoption, impacting both innovation and financial inclusion.",
    color: "text-destructive",
  },
  {
    icon: Video,
    title: "Digital Deception",
    description: "Fraudsters use deepfake videos, fake websites, and impersonation tactics to mislead investors and promote fake opportunities.",
    color: "text-accent",
  },
  {
    icon: Database,
    title: "Data Exploitation",
    description: "Scammers harvest personal and financial data through fake trading apps and phishing links, leading to identity theft and monetary loss.",
    color: "text-warning",
  },
];

const Challenges = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="about">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 cyber-grid opacity-20" />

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
            The Challenge
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Fraud in the <span className="text-gradient">FinTech Ecosystem</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Understanding the threats that modern investors face in the digital financial landscape.
          </p>
        </motion.div>

        {/* Challenge Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:bg-card transition-all duration-300 ${
                index === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-xl bg-secondary mb-4 ${challenge.color}`}>
                  <challenge.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {challenge.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {challenge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Challenges;
