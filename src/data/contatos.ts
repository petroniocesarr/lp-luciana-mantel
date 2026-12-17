// WhatsApp, e-mail e mensagens prontas usados no site inteiro
const wa = (numero: string, texto?: string) =>
  `https://wa.me/${numero}${texto ? `?text=${encodeURIComponent(`Olá! Vim pelo site da Luciana Mantel e ${texto}`)}` : ''}`;

export const producoes = { numero: '5511994172307', visivel: '(11) 99417-2307', link: wa('5511994172307') };
export const proprietarios = { numero: '5511976115218', visivel: '(11) 97611-5218', link: wa('5511976115218') };
export const linkBriefing = wa(producoes.numero, 'quero enviar um briefing.');
export const linkCadastro = wa(proprietarios.numero, 'quero cadastrar meu imóvel.');
export const linkDisponibilidade = (codigo: string) =>
  wa(producoes.numero, `quero consultar a disponibilidade do imóvel ${codigo}.`);
export const email = 'luciana@lucianamantel.com.br';
export const instagram = 'https://www.instagram.com/luciana.mantel';
