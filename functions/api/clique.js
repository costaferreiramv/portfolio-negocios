// Cloudflare Pages Function: avisa o CRM que alguém clicou num botão de WhatsApp de uma landing page.
// O clique não identifica a pessoa; vira só um aviso no CRM para o Marcus cadastrar o lead.
import { enviarAoCrm } from '../_lib/crm.js';

const PAGINAS = { loren: 'Loren Residence', 'casa-parque': 'Casa Parque' };
const BOTOES = { agendar: 'Agendar visita', whatsapp: 'Falar no WhatsApp', andares: 'Consultar andares' };

export async function onRequestPost(context) {
  const { request, env } = context;
  let c;
  try { c = await request.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const pagina = PAGINAS[c?.pagina];
  if (!pagina) return Response.json({ ok: false }, { status: 400 });
  const botao = BOTOES[c?.botao] || 'WhatsApp';
  context.waitUntil(enviarAoCrm(env, { tipo: 'clique', pagina, botao }));
  return Response.json({ ok: true });
}
