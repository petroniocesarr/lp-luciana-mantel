import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Central de dúvidas: categoria > pergunta, só do caminho escolhido na entrada do site
// (quem tem imóvel ou quem precisa de um). Sem escolha feita, os dois caminhos aparecem.
// Link direto: /duvidas/#tenho-um-imovel (perfil) ou /duvidas/#projeto-valores (categoria).
const semAcento = (t) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

function ligarFaq() {
  const raiz = document.querySelector('[data-faq]');
  if (!raiz || raiz.dataset.ligado) return;
  raiz.dataset.ligado = '1';

  const todos = (s, el = raiz) => [...el.querySelectorAll(s)];
  const busca = raiz.querySelector('[data-faq-busca]');
  const contagem = raiz.querySelector('[data-faq-contagem]');
  const vazio = raiz.querySelector('[data-faq-vazio]');
  const perfis = todos('[data-faq-perfil]');
  const paineis = todos('[data-faq-painel]');
  const cats = todos('[data-faq-cat]');
  const grupos = todos('[data-faq-grupo]');
  const itens = todos('[data-faq-item]');

  // Última categoria aberta em cada perfil
  const aberta = {};
  for (const p of paineis) aberta[p.dataset.faqPainel] = p.querySelector('[data-faq-cat]').dataset.faqCat;
  let perfil = 'projeto';
  // Com o caminho já escolhido no site, a página mostra só as perguntas dele
  const fixo = Boolean(document.documentElement.dataset.perfil);
  const doPerfil = (el) => el.closest('[data-faq-painel]').dataset.faqPainel === perfil;
  const totalVisivel = () => (fixo ? itens.filter(doPerfil).length : Number(contagem.dataset.faqTotal));

  const atualizarAltura = () => requestAnimationFrame(() => ScrollTrigger.refresh());

  function mostrar() {
    raiz.classList.remove('is-buscando');
    vazio.hidden = true;
    contagem.textContent = `${totalVisivel()} perguntas`;
    for (const b of perfis) b.setAttribute('aria-pressed', String(b.dataset.faqPerfil === perfil));
    for (const p of paineis) p.hidden = p.dataset.faqPainel !== perfil;
    const ativas = Object.values(aberta);
    for (const b of cats) b.setAttribute('aria-pressed', String(ativas.includes(b.dataset.faqCat)));
    for (const g of grupos) g.hidden = !ativas.includes(g.id);
    // No celular as categorias rolam na horizontal: mantém a escolhida à vista
    const faixa = raiz.querySelector(`[data-faq-painel="${perfil}"] .faq__cats`);
    const escolhida = faixa.querySelector('[aria-pressed="true"]');
    faixa.scrollTo({ left: escolhida.offsetLeft - (faixa.clientWidth - escolhida.offsetWidth) / 2 });
    for (const i of itens) i.hidden = false;
    atualizarAltura();
  }

  function buscar() {
    const termos = semAcento(busca.value).split(/\s+/).filter(Boolean);
    if (!termos.length) {
      for (const i of itens) i.open = false;
      mostrar();
      return;
    }
    let n = 0;
    raiz.classList.add('is-buscando');
    for (const i of itens) {
      i.hidden = (fixo && !doPerfil(i)) || !termos.every((t) => i.dataset.busca.includes(t));
      if (!i.hidden) n++;
    }
    for (const i of itens) i.open = !i.hidden && n <= 6;
    for (const g of grupos) g.hidden = !g.querySelector('[data-faq-item]:not([hidden])');
    for (const p of paineis) p.hidden = !p.querySelector('[data-faq-item]:not([hidden])');
    vazio.hidden = n > 0;
    contagem.textContent = `${n} ${n === 1 ? 'pergunta encontrada' : 'perguntas encontradas'}`;
    atualizarAltura();
  }

  function escolher(id) {
    const painel = paineis.find((p) => p.id === id || p.querySelector(`[data-faq-cat="${CSS.escape(id)}"]`));
    if (!painel) return false;
    perfil = painel.dataset.faqPainel;
    if (painel.id !== id) aberta[perfil] = id;
    busca.value = '';
    mostrar();
    return true;
  }
  const guardarNoEndereco = (id) => history.replaceState(history.state, '', `#${id}`);

  for (const b of perfis)
    b.addEventListener('click', () => {
      perfil = b.dataset.faqPerfil;
      mostrar();
      guardarNoEndereco(aberta[perfil]);
    });
  for (const b of cats)
    b.addEventListener('click', () => {
      escolher(b.dataset.faqCat);
      guardarNoEndereco(b.dataset.faqCat);
    });
  for (const i of itens) i.addEventListener('toggle', atualizarAltura);

  let espera;
  busca.addEventListener('input', () => {
    clearTimeout(espera);
    espera = setTimeout(buscar, 120);
  });

  const abrirDoEndereco = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && escolher(id)) requestAnimationFrame(() => raiz.scrollIntoView());
  };
  window.addEventListener('hashchange', abrirDoEndereco);
  document.addEventListener('astro:before-swap', () => window.removeEventListener('hashchange', abrirDoEndereco), {
    once: true,
  });

  if (document.documentElement.dataset.perfil === 'tem') perfil = 'imovel';
  mostrar();
  abrirDoEndereco();
  raiz.classList.add('is-pronto');
}

document.addEventListener('astro:page-load', ligarFaq);
