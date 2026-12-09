{
  // ===== CONFIGURAÇÃO =====
  // Observação para o desenvolvedor: o bloco "Leitura estratégica" usa claude.use("sample"),
  // que só existe dentro do claude.ai. Fora dele a chamada falha de propósito e a seção
  // permanece oculta (box.hidden), sem erro no console. Pode manter como está.
  const WHATSAPP = "5585997062961";                      // 55 + DDD + número (só dígitos). Vazio = direct.
  const DM = "https://ig.me/m/isaqueerodriguess";
  const LINKS = "index.html";
  // ===== fim =====

  const $ = id => document.getElementById(id);
  const app = $("app"), toast = $("toast");
  let tId; const show = m => { toast.textContent = m; toast.classList.add("on"); clearTimeout(tId); tId = setTimeout(() => toast.classList.remove("on"), 2800); };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  const Q = [
    { id:"perfil", k:"Contexto", q:"O que descreve melhor você hoje?", cols:true, opts:[
      {t:"Especialista ou profissional liberal"},{t:"Dono de empresa ou negócio"},
      {t:"Criador de conteúdo ou infoprodutor"},{t:"Vendo em marketplace ou e-commerce"}]},
    { id:"origem", k:"Contexto", q:"Como os clientes chegam até você hoje?", cols:true, opts:[
      {t:"Indicação e boca a boca", s:{cl:70,df:70}},{t:"Conteúdo e redes sociais", s:{cl:70,df:55}},
      {t:"Anúncios pagos", s:{cl:55,df:40}},{t:"Vitrine de marketplace", s:{cl:45,df:25}},
      {t:"Quase não chegam, eu é que corro atrás", s:{cl:15,df:15}}]},

    { id:"c1", k:"Comportamento", q:"Quando precisa tomar uma decisão importante, você:", opts:[
      {t:"Decide rápido e corrige no caminho", s:{d:2}},
      {t:"Conversa com pessoas e sente a reação", s:{i:2}},
      {t:"Evita mudança brusca e ajusta aos poucos", s:{e:2}},
      {t:"Junta dados e analisa antes de agir", s:{a:2}}]},
    { id:"c2", k:"Comportamento", q:"O que mais te irrita no dia a dia?", opts:[
      {t:"Lentidão e enrolação", s:{d:2}},{t:"Ambiente sem energia e sem troca", s:{i:2}},
      {t:"Mudar de rota toda hora", s:{e:2}},{t:"Improviso sem critério", s:{a:2}}]},
    { id:"c3", k:"Comportamento", q:"Na hora de vender, o que mais se parece com você?", opts:[
      {t:"Vou direto ao ponto e proponho", s:{d:2}},
      {t:"Construo relação, a venda vem depois", s:{i:2}},
      {t:"Atendo bem e espero a indicação", s:{e:2}},
      {t:"Explico tecnicamente até convencer", s:{a:2}}]},
    { id:"c4", k:"Comportamento", q:"Quando o resultado não vem, sua primeira reação é:", opts:[
      {t:"Aumentar o ritmo e fazer mais", s:{d:2}},{t:"Aparecer mais e falar com mais gente", s:{i:2}},
      {t:"Insistir no que já funcionava", s:{e:2}},{t:"Revisar os números e achar o erro", s:{a:2}}]},

    { id:"a1", k:"Arquétipo", q:"O que você mais quer que falem de você?", opts:[
      {t:"“Ele entende demais do assunto.”", s:{sabio:2}},
      {t:"“Ele entrega resultado.”", s:{heroi:2}},
      {t:"“Ele mudou o meu jogo.”", s:{mago:2}},
      {t:"“Ele fala o que ninguém tem coragem.”", s:{rebelde:2}}]},
    { id:"a2", k:"Arquétipo", q:"O que te move de verdade no trabalho?", opts:[
      {t:"Cuidar e resolver a vida das pessoas", s:{cuidador:2}},
      {t:"Ser o padrão de excelência do mercado", s:{soberano:2}},
      {t:"Criar coisas novas e bem feitas", s:{criador:2}},
      {t:"Ter liberdade e abrir caminhos novos", s:{explorador:2}}]},
    { id:"a3", k:"Arquétipo", q:"Qual frase combina mais com o seu trabalho?", cols:true, opts:[
      {t:"Eu explico o que ninguém explicou.", s:{sabio:3}},{t:"Eu faço acontecer.", s:{heroi:3}},
      {t:"Eu transformo.", s:{mago:3}},{t:"Eu mostro o que está errado.", s:{rebelde:3}},
      {t:"Eu cuido.", s:{cuidador:3}},{t:"Eu defino o padrão.", s:{soberano:3}},
      {t:"Eu crio.", s:{criador:3}},{t:"Eu abro caminhos.", s:{explorador:3}}]},

    { id:"e1", k:"Comunicação", q:"Você se sente mais natural quando está:", opts:[
      {t:"Explicando passo a passo", s:{didatico:3}},
      {t:"Provocando e confrontando ideias", s:{provocador:3}},
      {t:"Contando histórias e inspirando", s:{inspirador:3}},
      {t:"Mostrando dados e evidências", s:{analitico:3}},
      {t:"Conversando como se fosse um amigo", s:{proximo:3}}]},
    { id:"e2", k:"Comunicação", q:"Ao gravar um vídeo ou escrever um post, seu maior receio é:", opts:[
      {t:"Ficar raso demais", s:{analitico:1,didatico:1}},
      {t:"Ser chato", s:{inspirador:1,proximo:1}},
      {t:"Soar arrogante", s:{proximo:1,cuidador:1}},
      {t:"Não ser levado a sério", s:{didatico:1,soberano:1}},
      {t:"Gerar polêmica", s:{provocador:1,rebelde:1}}]},

    { id:"p1", k:"Posição", q:"Se eu perguntar ao seu cliente o que você faz, ele responde:", opts:[
      {t:"Exatamente o que eu faço", s:{cl:100}},
      {t:"Mais ou menos, com as palavras dele", s:{cl:60}},
      {t:"De um jeito genérico: “trabalha com isso aí”", s:{cl:30}},
      {t:"Não sei se ele saberia responder", s:{cl:5}}]},
    { id:"p2", k:"Posição", q:"Por que um cliente escolhe você e não o concorrente?", opts:[
      {t:"Tenho uma razão clara e explico em uma frase", s:{df:100}},
      {t:"Tenho, mas é difícil de explicar", s:{df:55}},
      {t:"Por qualidade e bom atendimento", s:{df:25}},
      {t:"Sinceramente, não sei", s:{df:5}}]},
    { id:"p3", k:"Posição", q:"Quando você fala o preço:", opts:[
      {t:"O cliente aceita, o valor já está entendido", s:{vl:100}},
      {t:"Às vezes ele negocia", s:{vl:60}},
      {t:"Quase sempre pedem desconto", s:{vl:25}},
      {t:"Eu já começo baixando para não perder", s:{vl:5}}]},
    { id:"p4", k:"Posição", q:"O seu conteúdo hoje:", opts:[
      {t:"Tem uma tese que eu repito sempre", s:{cl:100,vl:85}},
      {t:"Tem temas variados, sem linha fixa", s:{cl:50,vl:45}},
      {t:"Eu posto quando dá, sem plano", s:{cl:25,vl:25}},
      {t:"Quase não produzo", s:{cl:10,vl:15}}]}
  ];

  const PERFIS = {
    d:{n:"Executor",t:"Você decide rápido, detesta lentidão e aprende fazendo.",f:"Velocidade e capacidade de execução.",r:"Produzir muito volume sem direção: ação demais, repetição de tese de menos."},
    i:{n:"Comunicador",t:"Você convence no olho no olho e cria relação com facilidade.",f:"Presença e poder de influência.",r:"Depender do próprio carisma em vez de um método que funcione sem você na sala."},
    e:{n:"Construtor",t:"Você é consistente, confiável e constrói no longo prazo.",f:"Constância e confiança conquistada.",r:"Demorar demais para mudar o que já parou de funcionar."},
    a:{n:"Analista",t:"Você decide por critério, dado e precisão.",f:"Profundidade e credibilidade técnica.",r:"Esperar o conteúdo perfeito e, com isso, quase nunca publicar."}
  };
  const ARQ = {
    sabio:{n:"O Sábio",t:"Sua autoridade vem do que você entende. O mercado te procura para compreender algo que ninguém explicou direito.",c:"Explicar com profundidade e simplicidade.",r:"Ensinar tanto que o cliente acha que consegue fazer sozinho."},
    heroi:{n:"O Herói",t:"Sua autoridade vem do resultado que você entrega. O mercado te procura para vencer um desafio.",c:"Mostrar o antes e o depois, o esforço e a conquista.",r:"Prometer resultado e virar refém da próxima entrega."},
    mago:{n:"O Mago",t:"Sua autoridade vem da transformação que você provoca. O mercado te procura para virar uma chave.",c:"Revelar o que o cliente não estava enxergando.",r:"Soar mágico demais e perder credibilidade técnica."},
    rebelde:{n:"O Fora da Curva",t:"Sua autoridade vem de dizer o que o mercado evita dizer. Você incomoda e, por isso, é lembrado.",c:"Confrontar o senso comum com argumento.",r:"Viver de polêmica e nunca apresentar a solução."},
    cuidador:{n:"O Cuidador",t:"Sua autoridade vem da segurança que você passa. O mercado te procura para ser bem cuidado.",c:"Acolher, orientar e tirar o medo da decisão.",r:"Cuidar tanto que vira concessão: desconto, prazo, exceção."},
    soberano:{n:"O Soberano",t:"Sua autoridade vem do padrão que você estabelece. O mercado te procura para ter o melhor.",c:"Mostrar critério, exigência e nível de entrega.",r:"Parecer inacessível e perder conexão humana."},
    criador:{n:"O Criador",t:"Sua autoridade vem do que você é capaz de criar. O mercado te procura pela originalidade.",c:"Mostrar o processo, não só o resultado final.",r:"Trocar de ideia antes que a anterior tenha virado memória."},
    explorador:{n:"O Explorador",t:"Sua autoridade vem de ir onde os outros ainda não foram. O mercado te procura por caminhos novos.",c:"Narrar descobertas e abrir rotas.",r:"Começar muita coisa e consolidar pouca."}
  };
  const EST = {
    didatico:{n:"Didático",t:"Você organiza o que é confuso. Funciona melhor em conteúdo que ensina um passo por vez.",f:"Carrossel de método, vídeo de passo a passo, aula curta."},
    provocador:{n:"Provocador",t:"Você começa pelo incômodo. Funciona melhor em conteúdo que quebra uma crença logo nos primeiros segundos.",f:"Reel de opinião forte, post de “você está fazendo errado”."},
    inspirador:{n:"Inspirador",t:"Você move pela história. Funciona melhor em conteúdo com narrativa e virada.",f:"Bastidor com tese, caso de cliente contado como história."},
    analitico:{n:"Analítico",t:"Você convence com evidência. Funciona melhor em conteúdo com número, comparação e fonte.",f:"Post de dado de mercado, análise comparativa, estudo de caso."},
    proximo:{n:"Próximo",t:"Você fala como quem conversa. Funciona melhor em conteúdo direto, sem palco.",f:"Vídeo falado na câmera do celular, resposta a pergunta de seguidor."}
  };
  const ESTADOS = [
    {id:"invisivel",n:"Invisível",h:"O mercado ainda não sabe o que você faz.",
     d:"O problema não é entrega, é entendimento. Quando o mercado não consegue repetir o que você faz, ele não indica, não procura e não lembra. Tudo depende de você explicar de novo, uma pessoa por vez.",
     p:["Escreva em uma frase: eu ajudo [quem] a [resultado] através de [como].","Troque a bio do seu perfil por essa frase, sem adjetivo.","Publique sete dias seguidos sobre o mesmo tema, com a mesma tese."]},
    {id:"prateleira",n:"Mais um na prateleira",h:"Entendem o que você faz. Não entendem por que você.",
     d:"Você já é compreendido, mas ainda é comparável. Sem uma razão clara de escolha, o cliente decide pelo que consegue medir sozinho: preço, prazo e proximidade. Qualidade e bom atendimento não diferenciam, porque todo concorrente promete os dois.",
     p:["Liste três concorrentes e escreva o que eles dizem. Risque tudo o que você também diria.","O que sobrou é o começo da sua diferença. Transforme em uma frase.","Faça dessa frase a sua tese e repita em todo conteúdo por trinta dias."]},
    {id:"comparado",n:"Lembrado, mas comparado por preço",h:"Você é conhecido. Seu valor ainda não é percebido.",
     d:"Existe reconhecimento, mas a percepção de valor não acompanha a sua competência. É o vazamento clássico: você entrega num nível e é cobrado em outro. Normalmente a causa é comunicação que mostra o que você faz, mas não o que isso evita, resolve ou economiza para o cliente.",
     p:["Para cada serviço, escreva o custo de não resolver aquilo.","Troque descrições de entrega por consequências: o que muda na vida do cliente.","Na próxima proposta, apresente o preço depois do custo do problema, nunca antes."]},
    {id:"referencia",n:"Referência em construção",h:"A base está de pé. Falta escala e método.",
     d:"Clareza, diferença e valor já aparecem no seu negócio. A partir daqui o crescimento vem menos de ajuste e mais de sistema: transformar o que você sabe em método com nome e etapas, e repetir até virar vocabulário do seu mercado.",
     p:["Dê nome ao seu método e descreva as etapas dele.","Escolha uma série fixa de conteúdo e sustente por noventa dias.","Documente os casos com números: é o que sustenta preço e atrai os clientes certos."]}
  ];

  const state = { step:0, a:{}, lead:{} };
  const total = Q.length + 2;

  function setBar(){ $("pbar").style.width = Math.round((state.step / total) * 100) + "%"; }

  function compute(){
    const t={d:0,i:0,e:0,a:0}, arq={}, sty={}, pos={cl:[],df:[],vl:[]};
    Q.forEach(q => {
      const i = state.a[q.id]; if (i === undefined) return;
      const s = q.opts[i].s; if (!s) return;
      for (const k in s){
        if (k in t) t[k] += s[k];
        else if (k === "cl" || k === "df" || k === "vl") pos[k].push(s[k]);
        else if (k in ARQ) arq[k] = (arq[k]||0) + s[k];
        else sty[k] = (sty[k]||0) + s[k];
      }
    });
    const top = o => Object.keys(o).sort((x,y) => o[y]-o[x])[0];
    const avg = a => a.length ? Math.round(a.reduce((x,y)=>x+y,0)/a.length) : 50;
    const cl = avg(pos.cl), df = avg(pos.df), vl = avg(pos.vl);
    let est = ESTADOS[3];
    if (cl < 50) est = ESTADOS[0]; else if (df < 50) est = ESTADOS[1]; else if (vl < 50) est = ESTADOS[2];
    const styKeys = Object.keys(sty).filter(k => k in EST);
    const styTop = styKeys.sort((x,y) => sty[y]-sty[x])[0] || "proximo";
    const arqSorted = Object.keys(arq).sort((x,y) => arq[y]-arq[x]);
    return { perfil:top(t), arq:arqSorted[0]||"sabio", arq2:arqSorted[1], est:styTop, cl, df, vl, estado:est,
             menor: cl<=df && cl<=vl ? "clareza" : (df<=vl ? "diferença" : "valor percebido") };
  }

  function renderIntro(){
    app.className = "wrap step intro";
    app.innerHTML = `
      <span class="kicker">15 perguntas · cerca de 4 minutos</span>
      <h1>Descubra qual posição você ocupa hoje na mente do seu mercado.</h1>
      <p class="lede">Um diagnóstico que lê o seu comportamento, o arquétipo da sua marca e o seu estilo de comunicação — e devolve o seu estado atual com o primeiro passo para mudar.</p>
      <ul>
        <li><b>Perfil comportamental:</b> como você decide, vende e reage à pressão.</li>
        <li><b>Arquétipo de marca:</b> a figura que o mercado enxerga em você.</li>
        <li><b>Estilo de comunicação:</b> o jeito de falar em que você rende mais.</li>
        <li><b>Clareza, diferença e valor:</b> as três camadas do seu posicionamento, medidas.</li>
      </ul>
      <button class="btn b1" id="go">Começar o diagnóstico</button>
      <p class="meta">Suas respostas ficam no seu navegador. Nada é enviado sem você clicar.</p>`;
    $("go").onclick = () => { state.step = 1; render(); };
  }

  function renderQ(){
    const idx = state.step - 1, q = Q[idx];
    app.className = "wrap step";
    app.innerHTML = `
      <span class="kicker">${esc(q.k)} · ${idx+1} de ${Q.length}</span>
      <h2 class="q">${esc(q.q)}</h2>
      <div class="opts${q.cols ? " two" : ""}" id="opts">${
        q.opts.map((o,i) => `<button type="button" class="opt" data-i="${i}" aria-pressed="${state.a[q.id]===i}">${esc(o.t)}</button>`).join("")
      }</div>
      <div class="nav"><button class="back" id="back"${idx===0?" hidden":""}>Voltar</button></div>`;
    $("opts").onclick = e => {
      const b = e.target.closest(".opt"); if (!b) return;
      state.a[q.id] = +b.dataset.i;
      [...$("opts").children].forEach(c => c.setAttribute("aria-pressed", c === b));
      setTimeout(() => { state.step++; render(); }, 180);
    };
    if ($("back")) $("back").onclick = () => { state.step--; render(); };
  }

  function renderLead(){
    app.className = "wrap step intro";
    app.innerHTML = `
      <span class="kicker">Última etapa</span>
      <h2 class="q">Para personalizar o seu resultado</h2>
      <p class="help">O nome e o @ entram no diagnóstico e no resumo que você pode enviar para mim.</p>
      <div class="fields">
        <label class="f" for="nm">Seu nome<input id="nm" autocomplete="name" placeholder="Como você se chama" value="${esc(state.lead.nm||"")}"></label>
        <label class="f" for="ig">Seu Instagram<input id="ig" placeholder="@seuperfil" value="${esc(state.lead.ig||"")}"></label>
      </div>
      <div class="fields one" style="margin-top:14px">
        <label class="f" for="bio">Cole aqui a bio do seu perfil e o que você mais posta <span style="font-weight:400">(opcional, mas é o que deixa a análise específica)</span><textarea id="bio" placeholder="Ex.: Dentista especialista em ortodontia | Atendo em Fortaleza. Posto casos de antes e depois e dicas de saúde bucal.">${esc(state.lead.bio||"")}</textarea></label>
      </div>
      <div class="nav"><button class="back" id="back">Voltar</button><button class="btn b1" id="go">Ver meu diagnóstico</button></div>
      <p class="note">Não leio o seu perfil automaticamente. A análise usa o que você respondeu e o que você colar aqui.</p>`;
    $("back").onclick = () => { state.step--; render(); };
    $("go").onclick = () => {
      state.lead = { nm:$("nm").value.trim(), ig:$("ig").value.trim(), bio:$("bio").value.trim() };
      state.step++; render(); window.scrollTo(0,0);
    };
  }

  function msgFor(r){
    const L = state.lead;
    let t = "Olá! Vim através do diagnóstico do perfil do Isaque e gostaria de saber como funciona a mentoria de desenvolvimento profissional.";
    t += "\n\n— Meu diagnóstico —";
    if (L.nm) t += `\nNome: ${L.nm}`;
    if (L.ig) t += `\nInstagram: ${L.ig}`;
    t += `\nPerfil: ${PERFIS[r.perfil].n}`;
    t += `\nArquétipo: ${ARQ[r.arq].n}`;
    t += `\nComunicação: ${EST[r.est].n}`;
    t += `\nClareza ${r.cl} · Diferença ${r.df} · Valor ${r.vl}`;
    t += `\nEstado atual: ${r.estado.n}`;
    t += "\n\nPOSIÇÃO";
    return t;
  }

  function renderResult(){
    const r = compute(), P = PERFIS[r.perfil], A = ARQ[r.arq], E = EST[r.est], S = r.estado;
    const nome = state.lead.nm ? state.lead.nm.split(" ")[0] : "";
    app.className = "wrap step res";
    app.innerHTML = `
      <span class="state">Estado atual: ${esc(S.n)}</span>
      <h1>${esc(nome ? nome + ", " + S.h.charAt(0).toLowerCase() + S.h.slice(1) : S.h)}</h1>
      <p class="diag">${esc(S.d)}</p>

      <div class="panel">
        <h2>As três camadas do seu posicionamento</h2>
        <p class="sub">Quanto mais baixa a barra, mais o mercado decide por preço.</p>
        <div class="bars">
          <div class="row"><span class="lbl2">Clareza</span><i><b data-w="${r.cl}"></b></i><span class="val">${r.cl}</span></div>
          <div class="row"><span class="lbl2">Diferença</span><i><b data-w="${r.df}"></b></i><span class="val">${r.df}</span></div>
          <div class="row"><span class="lbl2">Valor</span><i><b data-w="${r.vl}"></b></i><span class="val">${r.vl}</span></div>
          <p class="cap">Sua camada mais frágil hoje é <b>${esc(r.menor)}</b>. É por ela que o diagnóstico começa.</p>
        </div>
      </div>

      <div class="cards">
        <div class="panel" style="margin-top:0">
          <span class="tag">Perfil comportamental</span>
          <h3>${esc(P.n)}</h3><p>${esc(P.t)}</p>
          <p class="sub"><b>Força:</b> ${esc(P.f)}</p>
          <div class="trap"><b>Armadilha:</b> ${esc(P.r)}</div>
        </div>
        <div class="panel" style="margin-top:0">
          <span class="tag">Arquétipo de marca</span>
          <h3>${esc(A.n)}${r.arq2 ? " <span style='font-weight:400;color:var(--mute)'>com traço de " + esc(ARQ[r.arq2].n) + "</span>" : ""}</h3>
          <p>${esc(A.t)}</p>
          <p class="sub"><b>Comunica melhor quando:</b> ${esc(A.c)}</p>
          <div class="trap"><b>Armadilha:</b> ${esc(A.r)}</div>
        </div>
        <div class="panel" style="margin-top:0">
          <span class="tag">Estilo de comunicação</span>
          <h3>${esc(E.n)}</h3><p>${esc(E.t)}</p>
          <p class="sub"><b>Formatos:</b> ${esc(E.f)}</p>
        </div>
      </div>

      <div class="firststep">
        <h2>Seu primeiro passo</h2>
        <p>Três movimentos que você consegue começar esta semana, sem depender de ninguém.</p>
        <ol>${S.p.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      </div>

      <div class="panel ai" id="aiBox" hidden>
        <h2>Leitura estratégica do seu perfil</h2>
        <p class="sub">Análise feita a partir das suas respostas e do que você colou sobre o seu perfil.</p>
        <button class="btn b2" id="aiGo" style="margin-top:16px">Gerar leitura estratégica</button>
        <div class="out" id="aiOut"></div>
      </div>

      <div class="panel" style="background:none;border-style:dashed">
        <h2>Mentoria de Marketing Pessoal e Criação de Metodologia de Ensino</h2>
        <p>Este diagnóstico mostra onde você está. A mentoria é o caminho de saída: posicionamento, narrativa e a transformação do que você sabe em um método próprio, com nome, etapas e jeito de ensinar.</p>
        <div class="cta">
          <a class="btn b1" id="send" href="#" target="_blank" rel="noopener">Enviar meu diagnóstico e conhecer a mentoria</a>
          <a class="btn b2" href="${esc(LINKS)}" target="_blank" rel="noopener">Ver todos os serviços</a>
          <button class="btn b2" id="again">Refazer o diagnóstico</button>
        </div>
      </div>

      <footer class="foot">
        <span>Isaque Rodrigues · Engenharia do Posicionamento</span>
        <span><a href="https://instagram.com/isaqueerodriguess" target="_blank" rel="noopener">@isaqueerodriguess</a></span>
      </footer>`;

    requestAnimationFrame(() => app.querySelectorAll(".bars b").forEach(b => b.style.width = b.dataset.w + "%"));

    const text = msgFor(r);
    const send = $("send");
    send.href = WHATSAPP ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text) : DM;
    send.onclick = () => { if (!WHATSAPP) { try { const p = navigator.clipboard && navigator.clipboard.writeText(text); if (p && p.then) p.then(() => show("Resumo copiado. É só colar no direct.")).catch(() => show("Copie o resumo e envie no direct.")); } catch(e) { show("Envie POSIÇÃO no direct."); } } };
    $("again").onclick = () => { state.step = 0; state.a = {}; render(); window.scrollTo(0,0); };

    setupAI(r);
  }

  async function setupAI(r){
    let sample = null;
    try { sample = await claude.use("sample"); } catch(e) { sample = null; }
    if (!sample) return;
    const box = $("aiBox"); if (!box) return;
    box.hidden = false;
    const btn = $("aiGo"), out = $("aiOut");
    btn.onclick = async () => {
      btn.disabled = true; btn.textContent = "Analisando…"; out.textContent = "Pensando…";
      const L = state.lead;
      const prompt = [
        "Você é um estrategista de marketing, comunicação, oratória e posicionamento digital, no estilo de Isaque Rodrigues (Engenharia do Posicionamento). Escreva em português do Brasil, direto, sem jargão e sem elogio vazio.",
        "",
        "Dados de quem respondeu um diagnóstico de posicionamento:",
        "- Nome: " + (L.nm || "não informado"),
        "- Instagram informado: " + (L.ig || "não informado"),
        "- Descrição do perfil, escrita pela própria pessoa: " + (L.bio || "não informada"),
        "- Segmento: " + (Q[0].opts[state.a.perfil]?.t || "não informado"),
        "- Como os clientes chegam: " + (Q[1].opts[state.a.origem]?.t || "não informado"),
        "- Perfil comportamental: " + PERFIS[r.perfil].n,
        "- Arquétipo de marca: " + ARQ[r.arq].n,
        "- Estilo de comunicação: " + EST[r.est].n,
        "- Clareza " + r.cl + "/100, Diferença " + r.df + "/100, Valor percebido " + r.vl + "/100",
        "- Estado atual: " + r.estado.n,
        "",
        "Você NÃO tem acesso ao perfil do Instagram. Trabalhe apenas com o que está acima e nunca invente números de seguidores, posts ou resultados. Se a descrição do perfil não foi informada, diga em uma linha que a leitura fica mais rasa sem ela.",
        "",
        "Escreva no máximo 300 palavras, em texto corrido com estes quatro títulos, cada um em uma linha própria, sem markdown e sem asteriscos:",
        "ESTADO ATUAL",
        "Duas a três frases sobre como o mercado provavelmente percebe essa pessoa hoje, considerando o arquétipo e o estilo dela.",
        "O QUE ESTÁ VAZANDO VALOR",
        "O principal ponto que a impede de ser escolhida sem comparar preço. Seja específico ao caso dela.",
        "COMO FALAR A PARTIR DE AGORA",
        "Um ajuste de bio em uma frase pronta para copiar, e o ângulo de conteúdo que combina com o arquétipo e o estilo dela.",
        "PRIMEIRO PASSO",
        "Uma única ação para os próximos sete dias, concreta e verificável."
      ].join("\n");
      try {
        const res = await sample(prompt, { modelTier:"default", onText: ({text}) => { out.textContent = text; } });
        out.textContent = res.text;
        btn.textContent = "Gerar de novo";
      } catch (err) {
        out.textContent = "";
        show(err && err.code === "rate_limited" ? "Muitas análises agora. Tente em instantes." : "Não consegui gerar a análise agora.");
        btn.textContent = "Tentar de novo";
      }
      btn.disabled = false;
    };
  }

  function render(){
    setBar();
    if (state.step === 0) renderIntro();
    else if (state.step <= Q.length) renderQ();
    else if (state.step === Q.length + 1) renderLead();
    else renderResult();
  }
  render();
}
