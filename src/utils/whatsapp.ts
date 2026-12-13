const getWhatsAppNumber = () => {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "");

  if (!number) {
    throw new Error("VITE_WHATSAPP_NUMBER must be configured.");
  }

  return number;
};

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;

export const getWhatsAppTelephoneUrl = () =>
  `tel:+${getWhatsAppNumber()}`;
