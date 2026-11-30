const campoBusca = document.querySelector("#campo-busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const botaoGratuitos = document.querySelector("#btn-gratuitos");
const contador = document.querySelector("#contador");
const lista = document.querySelector("#lista");
const mensagemVazia = document.querySelector("#msg-vazia");
const detalhe = document.querySelector("#detalhe");
const botoesIdioma = document.querySelectorAll(".btn-idioma");
const botoesFaq = document.querySelectorAll(".btn-faq");
const faqResposta = document.querySelector("#faq-resposta");

let idiomaAtual = "pt";
let itemDetalheAtual = null;
let faqAtivoAtual = null;



// Função t(): traduz textos da interface estática
function t(chave) {
  return (TEXTOS_UI[idiomaAtual] && TEXTOS_UI[idiomaAtual][chave]) || TEXTOS_UI.pt[chave] || chave;
}

// Função tr(): traduz campos multilíngues ({ pt, en, zh }) ou retorna string simples
function tr(valor) {
  if (!valor) return "";
  if (typeof valor === "object") {
    return valor[idiomaAtual] || valor.pt || Object.values(valor)[0] || "";
  }
  return valor;
}

// Traduz o nome do tema/categoria mantendo o value original do array
function traduzirTema(temaRaw) {
  const mapaTemas = TEXTOS_UI[idiomaAtual] && TEXTOS_UI[idiomaAtual].temas;
  if (mapaTemas && mapaTemas[temaRaw]) {
    return mapaTemas[temaRaw];
  }
  return temaRaw;
}

// Obtém o array principal independentemente de se chamar EXPOSICOES ou PONTOS
function obterListaDados() {
  if (typeof EXPOSICOES !== "undefined" && Array.isArray(EXPOSICOES)) {
    return EXPOSICOES;
  }
  if (typeof PONTOS !== "undefined" && Array.isArray(PONTOS)) {
    return PONTOS;
  }
  return [];
}

// Normaliza cada item para aceitar tanto o formato EXPOSICOES quanto PONTOS
function normalizarItem(item) {
  return {
    id: item.id,
    nome: tr(item.nome),
    tema: item.tipo || item.categoria || "Geral",
    descricao: tr(item.descricao),
    imagem: item.imagem || "img/placeholder.jpg",
    bairro: tr(item.bairro) || "Museu do Futebol",
    nota: typeof item.nota === "number" ? item.nota : null,
    gratuito: typeof item.gratuito === "boolean" ? item.gratuito : true,
    horario: tr(item.horario) || DADOS_FAQ.horario[idiomaAtual].texto
  };
}

// Gera as opções do filtro dinamicamente a partir do array em dados.js
function popularFiltroTemas() {
  const valorSelecionadoAntes = filtroCategoria.value;
  const dados = obterListaDados();

  const temasUnicos = [];
  dados.forEach(function (item) {
    const tema = item.tipo || item.categoria;
    if (tema && !temasUnicos.includes(tema)) {
      temasUnicos.push(tema);
    }
  });

  filtroCategoria.innerHTML = "";

  const optTodas = document.createElement("option");
  optTodas.value = "Todas";
  optTodas.textContent = t("todasCategorias");
  filtroCategoria.appendChild(optTodas);

  temasUnicos.forEach(function (tema) {
    const opt = document.createElement("option");
    opt.value = tema;
    opt.textContent = traduzirTema(tema);
    filtroCategoria.appendChild(opt);
  });

  if (valorSelecionadoAntes && (valorSelecionadoAntes === "Todas" || temasUnicos.includes(valorSelecionadoAntes))) {
    filtroCategoria.value = valorSelecionadoAntes;
  } else {
    filtroCategoria.value = "Todas";
  }
}

function somenteGratuitosLigado() {
  return botaoGratuitos.classList.contains("ativo");
}

function filtrarPontos() {
  const texto = campoBusca.value.toLowerCase().trim();
  const categoria = filtroCategoria.value;
  const soGratuitos = somenteGratuitosLigado();

  return obterListaDados().filter(function (itemBruto) {
    const item = normalizarItem(itemBruto);
    const passaNaBusca =
      item.nome.toLowerCase().includes(texto) ||
      item.descricao.toLowerCase().includes(texto);
    const passaNaCategoria =
      categoria === "Todas" || categoria === "" || item.tema === categoria;
    const passaNoGratuito = !soGratuitos || item.gratuito;

    return passaNaBusca && passaNaCategoria && passaNoGratuito;
  });
}

function criarCartao(itemBruto) {
  const item = normalizarItem(itemBruto);
  const cartao = document.createElement("article");
  cartao.className = "cartao";
  cartao.setAttribute("tabindex", "0");
  cartao.setAttribute("role", "button");
  cartao.setAttribute("aria-label", item.nome + " - " + traduzirTema(item.tema));

  const notaHtml = item.nota !== null ? "<p>" + t("notaLabel") + " " + item.nota.toFixed(1) + "</p>" : "";

  cartao.innerHTML =
    '<img class="cartao-img" src="' + item.imagem + '" alt="' + item.nome + '" loading="lazy">' +
    '<div class="cartao-conteudo">' +
      '<h2>' + item.nome + '</h2>' +
      '<p>' + traduzirTema(item.tema) + ' · ' + item.bairro + '</p>' +
      notaHtml +
      '<span class="cartao-badge">' + (item.gratuito ? t("gratuito") : t("pago")) + '</span>' +
    '</div>';

  cartao.addEventListener("click", function () {
    mostrarDetalhe(itemBruto);
  });

  cartao.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      mostrarDetalhe(itemBruto);
    }
  });

  return cartao;
}

function mostrarDetalhe(itemBruto) {
  itemDetalheAtual = itemBruto;
  const item = normalizarItem(itemBruto);
  const notaHtml = item.nota !== null ? '<p><strong>' + t("notaLabel") + '</strong> ' + item.nota.toFixed(1) + '</p>' : "";

  detalhe.innerHTML =
    '<img class="detalhe-img" src="' + item.imagem + '" alt="' + item.nome + '">' +
    '<h2>' + item.nome + '</h2>' +
    '<p><strong>' + t("temaLabel") + '</strong> ' + traduzirTema(item.tema) + '</p>' +
    '<p><strong>' + t("bairroLabel") + '</strong> ' + item.bairro + '</p>' +
    '<p><strong>' + t("entradaLabel") + '</strong> ' + (item.gratuito ? t("entradaGratuita") : t("entradaPaga")) + '</p>' +
    notaHtml +
    '<p><strong>' + t("horarioLabel") + '</strong> ' + item.horario + '</p>' +
    '<p>' + item.descricao + '</p>' +
    '<button id="btn-voltar" type="button">' + t("btnVoltar") + '</button>';

  const btnVoltar = document.querySelector("#btn-voltar");
  btnVoltar.addEventListener("click", fecharDetalhe);

  detalhe.hidden = false;
  lista.hidden = true;
  contador.hidden = true;
  mensagemVazia.hidden = true;
  btnVoltar.focus();
}

function fecharDetalhe() {
  itemDetalheAtual = null;
  detalhe.hidden = true;
  lista.hidden = false;
  contador.hidden = false;
}

function atualizarTextosEstaticos() {
  document.documentElement.lang = idiomaAtual === "zh" ? "zh-CN" : idiomaAtual === "en" ? "en" : "pt-BR";
  document.querySelector("#titulo-site").textContent = t("tituloSite");
  document.querySelector("#lbl-busca").textContent = t("lblBusca");
  campoBusca.placeholder = t("placeholderBusca");
  document.querySelector("#lbl-categoria").textContent = t("lblCategoria");
  botaoGratuitos.textContent = t("btnGratuitos");
  mensagemVazia.textContent = t("msgVazia");
  document.querySelector("#titulo-faq").textContent = t("tituloFaq");
  document.querySelector("#subtitulo-faq").textContent = t("subtituloFaq");

  const labelsFaq = t("faqBotoes");
  botoesFaq.forEach(function (btn) {
    const chave = btn.getAttribute("data-faq");
    if (labelsFaq[chave]) {
      btn.textContent = labelsFaq[chave];
    }
  });
}

function renderizarFaq(chave) {
  if (!chave || !DADOS_FAQ[chave]) {
    faqResposta.hidden = true;
    faqResposta.innerHTML = "";
    botoesFaq.forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
    });
    return;
  }

  const info = DADOS_FAQ[chave][idiomaAtual] || DADOS_FAQ[chave].pt;

  botoesFaq.forEach(function (b) {
    const ativo = b.getAttribute("data-faq") === chave;
    b.setAttribute("aria-expanded", ativo ? "true" : "false");
  });

  faqResposta.innerHTML =
    "<p>" + info.texto + "</p>" +
    '<p class="faq-fonte">' + info.fonte + "</p>";
  faqResposta.hidden = false;
}

function atualizarTela(manterDetalhe) {
  if (!manterDetalhe) {
    fecharDetalhe();
  }

  const pontos = filtrarPontos();

  lista.innerHTML = "";
  pontos.forEach(function (ponto) {
    lista.appendChild(criarCartao(ponto));
  });

  contador.textContent =
    pontos.length + " " + (pontos.length === 1 ? t("resultadoSingular") : t("resultadoPlural"));

  mensagemVazia.hidden = pontos.length !== 0;

  if (manterDetalhe && itemDetalheAtual) {
    mostrarDetalhe(itemDetalheAtual);
  }
}

// Troca de idioma sem recarregar a página
function mudarIdioma(novoIdioma) {
  idiomaAtual = novoIdioma;

  botoesIdioma.forEach(function (btn) {
    const isAtual = btn.getAttribute("data-lang") === novoIdioma;
    btn.classList.toggle("ativo", isAtual);
    btn.setAttribute("aria-pressed", isAtual ? "true" : "false");
  });

  atualizarTextosEstaticos();
  popularFiltroTemas();
  atualizarTela(Boolean(itemDetalheAtual));

  if (faqAtivoAtual) {
    renderizarFaq(faqAtivoAtual);
  }
}

// Eventos
campoBusca.addEventListener("input", function () {
  atualizarTela(false);
});

filtroCategoria.addEventListener("change", function () {
  atualizarTela(false);
});

botaoGratuitos.addEventListener("click", function () {
  botaoGratuitos.classList.toggle("ativo");
  botaoGratuitos.setAttribute("aria-pressed", somenteGratuitosLigado());
  atualizarTela(false);
});

botoesIdioma.forEach(function (btn) {
  btn.addEventListener("click", function () {
    mudarIdioma(btn.getAttribute("data-lang"));
  });
});

// FAQ acessível por clique, Enter e Esc
botoesFaq.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const chave = btn.getAttribute("data-faq");
    if (faqAtivoAtual === chave) {
      faqAtivoAtual = null;
      renderizarFaq(null);
    } else {
      faqAtivoAtual = chave;
      renderizarFaq(chave);
    }
  });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    if (faqAtivoAtual) {
      const btnAnterior = document.querySelector('.btn-faq[data-faq="' + faqAtivoAtual + '"]');
      faqAtivoAtual = null;
      renderizarFaq(null);
      if (btnAnterior) btnAnterior.focus();
    } else if (itemDetalheAtual) {
      fecharDetalhe();
    }
  }
});

// Inicialização
atualizarTextosEstaticos();
popularFiltroTemas();
atualizarTela(false);
