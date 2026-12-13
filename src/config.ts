// Datos de contacto y del sitio. Es el único lugar donde se cambian.

// Número de WhatsApp en formato internacional, solo dígitos y sin "+".
// Ejemplo para un celular de Buenos Aires: "54911" + los 8 dígitos.
// PENDIENTE: mientras esté vacío, el botón abre WhatsApp con el mensaje armado
// pero sin destinatario. Completarlo antes de publicar.
export const WHATSAPP_NUMERO = "";

if (import.meta.env.PROD && !/^\d{10,15}$/.test(WHATSAPP_NUMERO)) {
  console.warn("\n[itargalo] FALTA WHATSAPP_NUMERO en src/config.ts: los botones abren WhatsApp sin destinatario. No publicar así.\n");
}

export const WHATSAPP_MENSAJE =
  "Hola Ian, vi la página de Itargalo y quiero consultarte por mi negocio.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;

export const SITIO = {
  nombre: "Itargalo",
  titulo: "Itargalo | Automatización para negocios: WhatsApp, recordatorios y reportes",
  descripcion:
    "Itargalo automatiza la atención por WhatsApp, los recordatorios y los reportes de tu negocio. Escribime y vemos dónde estás perdiendo tiempo o plata.",
  eslogan: "Visión de gato, protección de lobo.",
};
