import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What electrical services do you provide?",
    a: "We specialize in electrical panel testing, commissioning, troubleshooting, panel renovation, rooftop installations, and manpower supply.",
  },
  {
    q: "Do you handle industrial electrical systems?",
    a: "Yes, we work with industrial electrical panels and systems with authorization up to 33KV.",
  },
  {
    q: "Do you provide emergency electrical support?",
    a: "Yes, we offer troubleshooting and technical support for electrical system issues.",
  },
  {
    q: "Do you provide skilled electricians?",
    a: "Yes, we supply qualified and trained electrical manpower for projects.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 bg-card">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading text-primary mb-4">Frequently Asked Questions</h2>
          <div className="electric-line w-24 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="electric-border rounded-lg px-5 bg-background"
              >
                <AccordionTrigger className="text-left font-subheading text-base font-semibold text-foreground hover:text-primary transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
