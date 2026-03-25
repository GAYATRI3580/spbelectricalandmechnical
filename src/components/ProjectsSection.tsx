import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import projectSolar from "@/assets/project-solar.jpg";
import projectPanel from "@/assets/project-panel.jpg";
import projectIndustrial from "@/assets/project-industrial.jpg";

const projects = [
  {
    name: "Solar Installation",
    location: "Hassan",
    desc: "Solar rooftop electrical installation project including system wiring, panel integration, and testing.",
    image: projectSolar,
  },
  {
    name: "ABC Electrical Project",
    location: "Hassan",
    desc: "Electrical distribution panel testing and commissioning for a commercial electrical setup.",
    image: projectPanel,
  },
  {
    name: "EFG Electrical System Project",
    location: "Hassan",
    desc: "Industrial electrical maintenance and troubleshooting work including panel servicing.",
    image: projectIndustrial,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading text-primary mb-4">Our Projects</h2>
          <div className="electric-line w-24 mx-auto mb-4" />
          <p className="section-subheading">Featured electrical projects delivered with excellence</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group rounded-lg overflow-hidden electric-border card-hover bg-background"
            >
              <div className="overflow-hidden aspect-video">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-sm font-semibold text-foreground mb-2 tracking-wide">
                  {p.name}
                </h3>
                <div className="flex items-center gap-1 text-accent text-xs mb-3 font-subheading font-medium">
                  <MapPin className="h-3 w-3" /> {p.location}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
