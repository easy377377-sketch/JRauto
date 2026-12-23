// Conteúdo por defeito. Depois de configurada a base de dados, os serviços e os contactos
// passam a ser editados no painel de administração.
export type Service = { id: number; name: string; description: string; icon: string; sort: number; active: boolean };

const s = (id: number, name: string, description: string, icon: string): Service =>
  ({ id, name, description, icon, sort: id * 10, active: true });

export const DEFAULT_SERVICES: Service[] = [
  s(1, "Mudança de óleo e filtros", "Substituição do óleo do motor e dos filtros, de acordo com o seu veículo.", "oil"),
  s(2, "Líquido de refrigeração", "Substituição do líquido de refrigeração do motor.", "coolant"),
  s(3, "Líquido de travões", "Substituição do líquido do sistema de travagem.", "brakefluid"),
  s(4, "Discos de travão", "Substituição de discos de travão gastos ou danificados.", "disc"),
  s(5, "Pastilhas de travão", "Substituição de pastilhas de travão.", "pads"),
  s(6, "Escovas limpa-vidros", "Substituição de escovas para uma melhor visibilidade.", "wiper"),
  s(7, "Manutenção geral", "Verificações e intervenções de manutenção do seu automóvel.", "battery"),
  s(8, "Diagnóstico básico", "Primeira análise de avisos no painel e sintomas do veículo.", "engine"),
  s(9, "Outros serviços de mecânica", "Descreva o que precisa. Realizados mediante disponibilidade.", "tools"),
];

export const ICONS = DEFAULT_SERVICES.map((x) => x.icon);
export const DISTRICTS = ["Lisboa", "Setúbal"] as const;
export const COVERAGE = "distritos de Lisboa e Setúbal";

export const CATEGORIES = ["Manutenção", "Mudanças de óleo", "Travões", "Filtros", "Ferramentas", "Outros trabalhos"] as const;

export const QUOTE_STATUS: Record<string, string> = {
  novo: "Novo", em_analise: "Em análise", orcamentado: "Orçamentado", aceite: "Aceite", concluido: "Concluído",
};
export const BOOKING_STATUS: Record<string, string> = {
  pendente: "Por confirmar", confirmada: "Confirmada", recusada: "Recusada", concluida: "Concluída",
};
export const TIME_SLOTS = ["Manhã", "Tarde", "Sem preferência"] as const;

export const NAV = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre nós" },
  { href: "/galeria", label: "Galeria" },
  { href: "/perguntas-frequentes", label: "Perguntas frequentes" },
  { href: "/contactos", label: "Contactos" },
];

export type Settings = {
  phone: string; whatsapp: string; email: string; whatsappMessage: string;
  legalName: string; nif: string; address: string; ralEntity: string; notice: string;
  financingEnabled: boolean; financingPartner: string; financingText: string;
};

export const DEFAULT_SETTINGS: Settings = {
  phone: "935901999",
  whatsapp: "934092640",
  email: "JRauto.2600@gmail.com",
  whatsappMessage: "Olá! Visitei o website da JRauto e gostaria de obter informações sobre um serviço automóvel.",
  legalName: "", nif: "", address: "", ralEntity: "", notice: "",
  financingEnabled: false, financingPartner: "", financingText: "",
};

export const formatPhone = (p: string) => p.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
