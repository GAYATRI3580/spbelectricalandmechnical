import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import galleryTools from "@/assets/gallery-tools.jpg";
import galleryControlPanel from "@/assets/gallery-control-panel.jpg";
import galleryPower from "@/assets/gallery-power.jpg";
import galleryElectrician from "@/assets/gallery-electrician.jpg";
import gallerySolar from "@/assets/gallery-solar.jpg";
import galleryBreaker from "@/assets/gallery-breaker.jpg";

const images = [
  { src: galleryTools, alt: "Electrical tools and multimeters", tall: true },
  { src: galleryControlPanel, alt: "Industrial control panel" },
  { src: galleryPower, alt: "Power distribution system" },
  { src: galleryElectrician, alt: "Electrician installing cables", tall: true },
  { src: gallerySolar, alt: "Solar panel installation" },
  { src: galleryBreaker, alt: "Circuit breaker panel board" },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading text-primary mb-4">Work Gallery</h2>
          <div className="electric-line w-24 mx-auto mb-4" />
          <p className="section-subheading">A glimpse into our professional electrical work</p>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setLightbox(img.src)}
            >
              <div className="rounded-lg overflow-hidden electric-border">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-foreground hover:text-primary transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={lightbox}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] rounded-lg object-contain"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
