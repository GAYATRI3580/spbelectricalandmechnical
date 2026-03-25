import { motion } from "framer-motion";
import { Zap, Settings, RefreshCw, Sun, Search, Users } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Electrical Distribution Panel Testing",
    desc: "Testing and diagnostics of electrical distribution panels to ensure safe operation and optimal performance.",
  },
  {
    icon: Settings,
    title: "Panel Commissioning",
    desc: "Professional commissioning of electrical panels ensuring safe startup and operational readiness.",
  },
  {
    icon: RefreshCw,
    title: "Panel Renovation / Retrofitting",
    desc: "Upgrading and modernizing old electrical panels to improve safety, performance, and compliance.",
  },
  {
    icon: Sun,
    title: "Roof-Top Solar installation/ Electrical Works",
    desc: "Electrical installations and maintenance for rooftop systems including solar installations.",
  },
  {
    icon: Search,
    title: "Troubleshooting Electrical Systems",
    desc: "Fast and accurate diagnosis of electrical faults and system failures.",
  },
  {
    icon: Users,
    title: "Qualified Skilled Manpower Supply",
    desc: "Providing trained electricians and technical staff for electrical projects and maintenance.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading text-primary mb-4">Our Electrical Services</h2>
          <div className="electric-line w-24 mx-auto mb-4" />
          <p className="section-subheading">
            Comprehensive electrical solutions for commercial and industrial needs
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-lg p-6 electric-border card-hover group cursor-default"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-foreground mb-3 tracking-wide">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
