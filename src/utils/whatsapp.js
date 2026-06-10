const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export function getWhatsappUrl(courseName = "") {
  const message = courseName
    ? `Hi, I need help with certification guidance for ${courseName}.`
    : "Hi, I need help with certification guidance.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
