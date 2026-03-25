import { motion } from "framer-motion";
import clientHpcl from "@/assets/client-hpcl.png";
import clientIocl from "@/assets/client-iocl.png";
import clientPolycab from "@/assets/client-polycab.png";
import clientPetronet from "@/assets/client-petronet.png";
import clientMagnasoft from "@/assets/client-magnasoft.png";

const clients = [
  { name: "HPCL", logo: clientHpcl },
  { name: "IOCL", logo: clientIocl },
  { name: "Polycab", logo: clientPolycab },
  { name: "Petronet MHB Limited", logo: clientPetronet },
  { name: "Magnasoft", logo: clientMagnasoft },
];

const ClientsSection = () => {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground tracking-wider mb-2">
            Our <span className="text-primary">Clients</span>
          </h2>
          <p className="text-muted-foreground font-subheading text-sm max-w-xl mx-auto">
            Trusted by leading companies across the energy and industrial sector
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group flex flex-col items-center gap-3"
            >
              <div className="bg-white/90 rounded-xl p-6 w-36 h-36 flex items-center justify-center electric-border group-hover:shadow-[0_0_25px_-5px_hsl(var(--primary)/0.3)] transition-shadow duration-300">
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="max-h-24 max-w-24 object-contain"
                />
              </div>
              <span className="font-subheading text-sm font-semibold text-muted-foreground tracking-wide">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
