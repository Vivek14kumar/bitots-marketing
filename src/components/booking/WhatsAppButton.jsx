import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const whatsappNumber = "918796872664";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello, I want demo for my hospital/Clinic/Pharmacy."
  )}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bottom-16 md:bottom-4 md:right-4 
                 bg-green-500 text-white p-2 md:p-2 rounded-full 
                 shadow-lg hover:scale-110 transition-all duration-300 
                 z-50 animate-pulse hover:animate-none
                 ring-4 ring-green-500/30"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}
