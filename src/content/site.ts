/**
 * Conteúdo do site em um único lugar.
 * Fontes dos dados (consultadas em 15/12/2026):
 *  - Instagram oficial @vistadaserraigarape (bio e publicações)
 *  - Linktree oficial (WhatsApp, Airbnb, localização)
 *  - Anúncio do Airbnb (capacidade e comodidades informadas pelo anfitrião)
 *  - Google Maps (coordenadas)
 * Nada aqui foi inventado. Campos vazios ("") não aparecem no site até serem preenchidos.
 */
export const site = {
  nome: "Fazenda Vista da Serra",
  descricaoCurta: "Espaço de eventos com hospedagem em Igarapé, Minas Gerais, com vista para a Serra da Pedra Grande.",
  lema: "Mais que um lugar. Uma experiência.",
  cidade: "Igarapé – MG",
  localidade: "Condomínio Vista da Serra, Igarapé – MG",

  contato: {
    /** Somente dígitos, com DDI 55 e DDD. */
    whatsapp: "5531994870018",
    instagram: "vistadaserraigarape",
    airbnb: "https://airbnb.com/h/vistadaserra-igarape",
    mapsLink: "https://maps.app.goo.gl/aWRHBfyCXAv7A2vq5",
    coordenadas: { lat: -20.0893072, lng: -44.3626329 },
    /** Preencha para exibir. */
    email: "",
  },

  /** Responsável pelo tratamento de dados (LGPD-01/LGPD-10). Preencha antes de publicar. */
  controlador: {
    razaoSocial: "",
    cnpj: "",
    /** Canal específico para privacidade. Vazio = usa o WhatsApp oficial. */
    emailPrivacidade: "",
  },

  eventos: [
    "Casamentos",
    "Festas de 15 anos",
    "Confraternizações de empresas",
    "Réveillon e festas de fim de ano",
    "Encontros e reencontros de turma",
  ],

  hospedagem: {
    numeros: [
      { valor: "16+", rotulo: "hóspedes" },
      { valor: "5", rotulo: "quartos" },
      { valor: "21", rotulo: "camas" },
      { valor: "4", rotulo: "banheiros" },
    ],
    comodidades: [
      "Piscina privativa",
      "Cozinha externa com churrasqueira",
      "Wi-Fi e espaço de trabalho",
      "Estacionamento gratuito no local",
      "Aceita animais de estimação",
    ],
  },

  tiposDeContato: ["Casamento", "Festa de 15 anos", "Confraternização", "Hospedagem", "Outro evento"],

  versaoDocumentosLegais: "1.0, de 15/12/2026",
} as const;

export type Site = typeof site;
