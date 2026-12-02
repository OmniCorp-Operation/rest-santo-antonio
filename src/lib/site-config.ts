export const site = {
  name: "Restaurante Santo Antônio",
  tagline: "Frango com Polenta",
  since: 1962,
  phoneDisplay: "(11) 96579-1066",
  whatsappNumber: "5511965791066",
  address: {
    street: "Rua Augusto Venturini, 68",
    district: "Batistini",
    city: "São Bernardo do Campo",
    state: "SP",
    zip: "09842-040",
  },
  priceRange: "R$ 30 a R$ 50 por pessoa",
} as const;

export const fullAddress = `${site.address.street} - ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.zip}`;

export const mapsQuery = encodeURIComponent(fullAddress);
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export const whatsappMessages = {
  pedido: "Olá! Quero fazer um pedido.",
  reserva: "Olá! Quero reservar uma mesa.",
  evento: "Olá! Quero um orçamento para evento.",
  cardapio: "Olá! Gostaria de receber o cardápio.",
  geral: "Olá! Vim pelo site do Restaurante Santo Antônio.",
} as const;

export type WhatsappContext = keyof typeof whatsappMessages;

export function whatsappLink(context: WhatsappContext = "geral") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(whatsappMessages[context])}`;
}

/** Horários por dia da semana (0 = domingo). null = fechado. Minutos desde 00:00. */
export const hours: Record<number, { open: number; close: number } | null> = {
  0: { open: 9 * 60 + 30, close: 16 * 60 },
  1: { open: 9 * 60 + 30, close: 15 * 60 },
  2: null,
  3: { open: 9 * 60 + 30, close: 16 * 60 },
  4: { open: 9 * 60 + 30, close: 16 * 60 },
  5: { open: 9 * 60 + 30, close: 16 * 60 },
  6: { open: 9 * 60 + 30, close: 16 * 60 },
};

export const hoursTable = [
  { label: "Segunda", value: "9h30 às 15h" },
  { label: "Terça", value: "Fechado" },
  { label: "Quarta a domingo", value: "9h30 às 16h" },
];

export const testimonials = [
  {
    quote:
      "Melhor polenta do mundo! O atendimento nem se fala: atencioso, cordial, incrível!",
    author: "Thais Noronha Coatti",
    role: "Avaliação no Google",
  },
  {
    quote:
      "Frango a passarinho bem temperado e polenta crocante. Massas caseiras, saborosas, assim como o molho.",
    author: "Roberto Tatiyama",
    role: "Local Guide, Google",
  },
  {
    quote:
      "A comida estava realmente deliciosa e superou minhas expectativas. Fiquei impressionado com a polenta.",
    author: "Luiz Gustavo Gondo",
    role: "Local Guide, Google",
  },
  {
    quote: "Minha família frequenta desde os anos 60.",
    author: "FZechetti",
    role: "Local Guide, Google",
  },
];

export const faq = [
  {
    q: "Vocês fazem entrega?",
    a: "Sim. Chame no WhatsApp, escolha os pratos e receba em casa ou retire no balcão.",
  },
  {
    q: "Preciso reservar mesa?",
    a: "Para grupos e datas especiais, recomendamos avisar antes pelo WhatsApp.",
  },
  {
    q: "Vendem massa para levar?",
    a: "Sim, temos massas frescas para levar para casa. Pergunte pelo WhatsApp.",
  },
  {
    q: "Vocês fazem eventos?",
    a: "Sim. Fale com a gente para combinar data, cardápio e valores.",
  },
];
