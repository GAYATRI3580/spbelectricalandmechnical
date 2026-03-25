import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phone = "919515276581";
  const message = encodeURIComponent("Hello, I would like to know more about your electrical services.");
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
      style={{ boxShadow: "0 4px 20px hsl(142 70% 45% / 0.4)" }}
    >
      <MessageCircle className="h-7 w-7 text-foreground" />
    </a>
  );
};

export default WhatsAppButton;
