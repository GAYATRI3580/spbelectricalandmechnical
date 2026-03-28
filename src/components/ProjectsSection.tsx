import { motion } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import projectSolar from "@/assets/project-solar.jpg";
import projectPanel from "@/assets/project-panel.jpg";
import projectIndustrial from "@/assets/project-industrial.jpg";
import projectElectricians from "@/assets/project-electricians.webp";
import projectVfd from "@/assets/project-vfd.png";
import projectFlpSwitch from "@/assets/project-flp-switch.jpeg";

const projects = [
  {
    name: "Roof-Top Solar Installation and Maintenance",
    location: "Hassan,KARNATAKA",
    desc: "Solar rooftop electrical installation project including system wiring, panel integration, and testing.",
    image: projectSolar,
  },
  {
    name: "Radar cabling and instruments installation",
    location: "Hassan,KARNATAKA",
    desc: "Radar cabling and instrument installation involves connecting cables and setting up instruments to ensure accurate signal transmission and smooth operation of radar systems.",
    image: projectPanel,
  },
  {
    name: "250kva DG Instln,Relay Repair and Fuses Supply  at HPCL",
    location: "Hassan,KARNATAKA",
    desc: "Instln and Commissioning of 250Kva DG with AMF/ATS Panel retrofitting for plant emergency system HPCL .ABB 11KV VCB Numerical relay rectification/calibration Autocad Electrical SLD Modification ",
    image: projectIndustrial,
  },
  {
    name: "Deployment of Electricians at Hubli HPCL new IRD",
    location: "Hubli,KARNATAKA",
    desc: "Deployement of 3 Electricians & 1 Electrical supervisor for OSID Audit preparation at HPCL new IRD Hubli.",
    image: projectElectricians,
  },
  {
    name: "Repair of HSD VFD and Soft Starter at HPCL Hassan ",
    location: "Hassan,KARNATAKA",
    desc: "90KW VFD &zSoft starter servicing and repair of LS  XCB  PLC Checking at HPCL POL Terminal Hassan.",
    image: projectVfd,
  },
  {
    name: "Supply & Fixing of FLP-WP limit switch & Hooters at HPCL ",
    location: "Hassan,KARNATAKA",
    desc: "Sup & Inst of IP66 FLP-WP Proximetic limit switches for Tank dykes and localised field Hooter.",
    image: projectFlpSwitch,
  },
];

const ITEMS_PER_PAGE = 3;

const ProjectsSection = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const currentProjects = projects.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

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
          {currentProjects.map((p, i) => (
            <motion.div
              key={page * ITEMS_PER_PAGE + i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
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

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === page ? "bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
