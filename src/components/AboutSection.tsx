import { motion } from "framer-motion";
import { Shield, Award, Users, Zap } from "lucide-react";
import aboutImg from "@/assets/about-electricians.jpg";

const highlights = [
  { icon: Zap, text: "3+ Years Professional Experience" },
  { icon: Shield, text: "Authorized Electrical License up to 33KV" },
  { icon: Award, text: "Class 1 Electrical Contractor" },
  { icon: Users, text: "Reliable Skilled Manpower Supply" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading text-primary mb-4">About Our Company</h2>
          <div className="electric-line w-24 mx-auto mb-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-lg overflow-hidden electric-border">
              <img
                src={aboutImg}
                alt="Professional electrician testing electrical panel"
                className="w-full h-auto object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">SPB Electrical and Mechanical Works</strong> is a professional electrical contracting service led by{" "}
              <strong className="text-accent">Surya Prakash Killi</strong>, specializing in electrical panel testing, commissioning, troubleshooting, and industrial electrical services.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With strong technical expertise and licensed authorization up to 33KV electrical systems, we ensure safe, efficient, and reliable electrical solutions for commercial and industrial clients.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our focus is on quality workmanship, safety standards, and efficient electrical performance. We provide skilled manpower and advanced technical services to ensure electrical systems operate at peak performance.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary">
                  <h.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{h.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
