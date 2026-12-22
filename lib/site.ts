export const site = {
  name: "Maria Eduarda Moutinho",
  profession: "Nutricionista",
  title: "Maria Eduarda Moutinho | Nutricionista em Recife",
  // Número confirmado no link da bio do Instagram
  // (@nutrimariaeduardamoutinho): wa.me/5581992097142.
  phone: "5581992097142",
  displayPhone: "+55 81 99209-7142",
  contactUrl: "https://api.whatsapp.com/send?phone=5581992097142",
  instagram: "https://www.instagram.com/nutrimariaeduardamoutinho/",
  instagramHandle: "@nutrimariaeduardamoutinho",
  description:
    "Maria Eduarda Moutinho, nutricionista em Recife (CRN6 39978), no Rio Mar Trade Center. Saúde digestiva e recomposição corporal, com compreensão, critério e individualidade.",
};

const messages = {
  presencial:
    "Olá, Maria Eduarda! Gostaria de receber informações sobre os atendimentos no consultório, no Rio Mar Trade Center.",
  geral:
    "Olá, Maria Eduarda! Gostaria de receber informações sobre os atendimentos.",
};

export function bookingLink(kind: "presencial" | "geral" = "geral") {
  return `${site.contactUrl}&text=${encodeURIComponent(messages[kind])}`;
}
