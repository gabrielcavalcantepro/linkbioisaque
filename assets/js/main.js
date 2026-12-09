{
  // ===== CONFIGURAÇÃO =====
  // Com o número preenchido (só dígitos, com 55 + DDD), o formulário e os cartões abrem o WhatsApp com a mensagem pronta.
  // Vazio: a mensagem é copiada e o visitante vai para o seu direct do Instagram.
  const WHATSAPP = "";
  const DM = "https://ig.me/m/isaqueerodriguess";
  const DIAGNOSTICO = "diagnostico.html";
  // ===== fim =====

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const arrow = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const toast = document.getElementById("toast");
  let tId;
  const show = m => { toast.textContent = m; toast.classList.add("on"); clearTimeout(tId); tId = setTimeout(() => toast.classList.remove("on"), 2800); };
  const copy = (txt, ok, fail) => { try { const p = navigator.clipboard && navigator.clipboard.writeText(txt); if (p && p.then) p.then(() => show(ok)).catch(() => show(fail)); else show(fail); } catch (e) { show(fail); } };

  document.querySelectorAll(".js-diag").forEach(a => a.href = DIAGNOSTICO);
  document.getElementById("direct").href = WHATSAPP ? "https://wa.me/" + WHATSAPP : DM;

  const minis = {
    steps: `<div class="mini"><span class="cap">Do conhecimento ao método</span><div class="steps"><span class="ok">Experiência</span><span class="ok">Método</span><span class="now">Aulas</span><span>Alunos</span></div></div>`,
    ads: `<div class="mini"><span class="cap">Na vitrine do marketplace</span><div class="ads"><div class="ad"><b>Anúncio genérico</b><em>briga por preço</em></div><div class="ad good"><b>Marca posicionada</b><em>vende por valor</em></div></div></div>`,
    meter: `<div class="mini"><span class="cap">O vazamento de valor</span><div class="meter"><div><span>Sua competência</span><i style="--w:92%;--c:var(--ink)"></i></div><div><span>O que o mercado percebe</span><i style="--w:44%;--c:#a9a6a0"></i></div></div><span class="gap">A consultoria fecha essa distância.</span></div>`,
    week: `<div class="mini"><span class="cap">Uma semana de conteúdo com tese</span><div class="week"><span><b>Seg</b>Reel diagnóstico</span><span><b>Ter</b>Carrossel</span><span><b>Qua</b>Reel opinião</span><span><b>Qui</b>Caso real</span><span><b>Sex</b>Bastidor</span></div></div>`
  };

  const services = [
    { id: "mentoria", meta: "Para especialistas e mentores", img: "mentoria", word: "MENTORIA", mini: "steps",
      title: "Mentoria de Marketing Pessoal e Criação de Metodologia de Ensino", text: "Para especialistas que querem ser percebidos como referência e transformar o que sabem em um método próprio, com nome, etapas e jeito de ensinar.", cta: "Quero a mentoria" },
    { id: "marketplace", meta: "Para quem vende online", img: "marketplace", word: "MARKETPLACE", mini: "ads",
      title: "Consultoria de Vendas em Marketplace", text: "Para marcas no Mercado Livre, Shopee, Amazon, TikTok Shop e similares que não querem competir só por preço.", cta: "Quero vender melhor" },
    { id: "conteudo", meta: "Para marcas com frequência", img: "conteudo", word: "CONTEÚDO", mini: "week",
      title: "Time de Produção de Conteúdo", text: "Para marcas que já sabem o que dizer e precisam de um time para dizer com constância e padrão.", cta: "Quero um time de conteúdo" }
  ];

  const grid = document.getElementById("grid");
  grid.innerHTML = services.map(s => `
    <a class="card" id="${esc(s.id)}" href="${esc(WHATSAPP ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Olá, Isaque! Quero saber sobre " + s.title + ".") : DM)}" target="_blank" rel="noopener" data-word="${esc(s.word)}">
      <div class="ph"><img src="assets/img/${s.img}-600.webp" srcset="assets/img/${s.img}-400.webp 400w, assets/img/${s.img}-600.webp 600w, assets/img/${s.img}-900.webp 900w" sizes="(min-width:1000px) 360px, 90vw" width="900" height="675" alt="" loading="lazy" decoding="async"></div>
      <div class="bd">
        <span class="meta">${esc(s.meta)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        ${minis[s.mini]}
        <div class="go"><span>${esc(s.cta)}<small>No direct, envie <b>${esc(s.word)}</b></small></span><span class="ar">${arrow}</span></div>
      </div>
    </a>`).join("");
  grid.addEventListener("click", e => {
    const a = e.target.closest(".card");
    if (!a || WHATSAPP) return;
    copy(a.dataset.word, `"${a.dataset.word}" copiado. Cole no direct.`, `Envie "${a.dataset.word}" no direct.`);
  });

  const opts = {
    need: ["Mentoria e metodologia de ensino", "Vendas em marketplace", "Produção de conteúdo", "Diagnóstico de posicionamento", "Ainda não sei"],
    stage: ["Estou começando", "Já vendo e quero crescer", "Já sou bom e quero ser referência"],
    when: ["Agora", "Nos próximos 30 dias", "Estou pesquisando"]
  };
  const state = { need: [], stage: "", when: "" };
  Object.keys(opts).forEach(key => {
    const box = document.getElementById(key);
    box.innerHTML = opts[key].map((o, i) => `<button type="button" class="chip" id="${key}-${i}" aria-pressed="false" data-v="${esc(o)}">${esc(o)}</button>`).join("");
    box.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      const v = b.dataset.v;
      if (key === "need") {
        const on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", on);
        state.need = on ? [...state.need, v] : state.need.filter(x => x !== v);
      } else {
        const on = state[key] !== v;
        box.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", "false"));
        if (on) b.setAttribute("aria-pressed", "true");
        state[key] = on ? v : "";
      }
      render();
    });
  });
  const fName = document.getElementById("fName"), fBiz = document.getElementById("fBiz");
  const bubble = document.getElementById("bubble"), send = document.getElementById("send"), hint = document.getElementById("hint");
  const msg = () => {
    const nm = fName.value.trim(), bz = fBiz.value.trim();
    let t = "Olá, Isaque!";
    if (nm) t += ` Sou ${nm}${bz ? `, de ${bz}` : ""}.`; else if (bz) t += ` Trabalho com ${bz}.`;
    t += `\n\nTenho interesse em: ${state.need.length ? state.need.join(", ") : "..."}.`;
    if (state.stage) t += `\nMomento: ${state.stage}.`;
    if (state.when) t += `\nQuero começar: ${state.when.toLowerCase()}.`;
    t += "\n\nPOSIÇÃO";
    return t;
  };
  function render() {
    const t = msg();
    bubble.textContent = t;
    const ok = state.need.length > 0;
    send.setAttribute("aria-disabled", ok ? "false" : "true");
    send.textContent = WHATSAPP ? "Continuar no WhatsApp" : "Copiar e abrir o direct";
    send.href = WHATSAPP ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t) : DM;
    hint.textContent = ok ? (WHATSAPP ? "A mensagem já vai escrita no WhatsApp." : "A mensagem é copiada. É só colar no direct.") : "Escolha pelo menos o que você precisa.";
  }
  [fName, fBiz].forEach(i => i.addEventListener("input", render));
  send.addEventListener("click", () => { if (!WHATSAPP) copy(msg(), "Mensagem copiada. Cole no direct.", "Copie a mensagem e envie no direct."); });
  render();
}
