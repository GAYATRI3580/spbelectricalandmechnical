import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const phoneNumber = "919515276581";
    const emailId = "spbelectric.1425@gmail.com";

    // Build message text
    const msgParts = [
      `Name: ${form.name.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : "",
      form.email.trim() ? `Email: ${form.email.trim()}` : "",
      `Message: ${form.message.trim()}`,
    ].filter(Boolean).join("\n");

    // Open WhatsApp with pre-filled message
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msgParts)}`;
    window.open(waUrl, "_blank");

    // Also open mailto as fallback
    const subject = encodeURIComponent(`Enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(msgParts);
    window.open(`mailto:${emailId}?subject=${subject}&body=${body}`, "_self");

    toast.success("Redirecting to WhatsApp & Email. Thank you!");
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading text-primary mb-4">Get In Touch</h2>
          <div className="electric-line w-24 mx-auto mb-4" />
          <p className="section-subheading">Ready to power up your project? Contact us today.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4 p-4 rounded-lg bg-card electric-border">
              <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-heading text-xs font-semibold text-foreground tracking-wider mb-1">Address</h4>
                <p className="text-muted-foreground text-sm">
                  Ward No.38, 8th Cross<br />
                  K Hosakoppalu<br />
                  Hassan, Karnataka – 573201
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-card electric-border">
              <Phone className="h-6 w-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-heading text-xs font-semibold text-foreground tracking-wider mb-1">Phone</h4>
                <a href="tel:+919515276581" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  +91 9515276581
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-card electric-border">
              <Mail className="h-6 w-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-heading text-xs font-semibold text-foreground tracking-wider mb-1">Email</h4>
                <a href="mailto:spbelectric.1425@gmail.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  spbelectric.1425@gmail.com
                </a>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-lg overflow-hidden electric-border">
              <iframe
                title="SPB Electrical Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31103.456!2d76.0833!3d13.0068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba4d34c4bbbb46f%3A0xb2e1c97a81d6f5e7!2sHassan%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-card rounded-lg p-6 electric-border space-y-5">
              <div>
                <label className="block text-sm font-subheading font-semibold text-foreground mb-1.5 tracking-wide">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Your Name"
                  maxLength={100}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-subheading font-semibold text-foreground mb-1.5 tracking-wide">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Your Phone Number"
                  maxLength={15}
                />
              </div>
              <div>
                <label className="block text-sm font-subheading font-semibold text-foreground mb-1.5 tracking-wide">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Your Email"
                  maxLength={255}
                />
              </div>
              <div>
                <label className="block text-sm font-subheading font-semibold text-foreground mb-1.5 tracking-wide">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all min-h-[120px] resize-y"
                  placeholder="How can we help you?"
                  maxLength={1000}
                  required
                />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
