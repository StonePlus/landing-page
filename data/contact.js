const phoneDigits = "5585998021480";

export const phoneContact = {
  display: "+55 (85) 99802-1480",
  telephoneUrl: `tel:+${phoneDigits}`,
  whatsappUrl: `https://wa.me/${phoneDigits}`,
};

export const contactItems = [
  {
    iconClass: "mi-location",
    title: "Onde Estamos",
    text: "Av. Antônio Sales, 535 - Joaquim Távora, Fortaleza - CE, 60135-100",
    link: {
      url: "https://maps.app.goo.gl/xXJxCxLep13Pd3cC9",
      text: "Ver no Mapa",
      rel: "nofollow noopener",
      target: "_blank",
    },
  },
  {
    iconClass: "mi-email",
    title: "E-mail",
    text: "contato@stoneplus.com.br",
    link: {
      url: "mailto:contato@stoneplus.com.br",
      text: "Fale Conosco",
    },
  },
  {
    iconClass: "mi-mobile",
    title: "Telefone",
    text: phoneContact.display,
    link: {
      url: phoneContact.telephoneUrl,
      text: "Solicite um orçamento",
    },
  },
];
