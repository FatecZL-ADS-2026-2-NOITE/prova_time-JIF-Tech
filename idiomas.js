const TEXTOS = {
  pt: {
    titulo: "Vitrine do Museu do Futebol",
    busca: "Buscar exposição...",
    vazio: "Nenhuma exposição encontrada",
    todos: "Todos os tipos",
    detalhes: "Ver detalhes",
    voltar: "Voltar",
    faq: "Perguntas frequentes",
    resultados: "resultados",
    tipo_longa: "Longa duração",
    tipo_itinerante: "Itinerante",
    tipo_online: "Online",
    tipo_temporaria: "Temporária",
    situacao_ativa: "Em exibição",
    situacao_encerrada: "Encerrada"
  },
  en: {
    titulo: "Football Museum Showcase",
    busca: "Search exhibition...",
    vazio: "No exhibitions found",
    todos: "All types",
    detalhes: "See details",
    voltar: "Back",
    faq: "Frequently asked questions",
    resultados: "results",
    tipo_longa: "Long-term",
    tipo_itinerante: "Traveling",
    tipo_online: "Online",
    tipo_temporaria: "Temporary",
    situacao_ativa: "On view",
    situacao_encerrada: "Ended"
  },
  zh: {
    titulo: "足球博物馆展览橱窗",
    busca: "搜索展览...",
    vazio: "未找到展览",
    todos: "所有类型",
    detalhes: "查看详情",
    voltar: "返回",
    faq: "常见问题",
    resultados: "个结果",
    tipo_longa: "长期展览",
    tipo_itinerante: "巡回展览",
    tipo_online: "线上展览",
    tipo_temporaria: "临时展览",
    situacao_ativa: "展出中",
    situacao_encerrada: "已结束"
  }
};
let idioma = new URLSearchParams(location.search).get("lang") || "pt";
if (!TEXTOS[idioma]) idioma = "pt";
const t = chave => TEXTOS[idioma][chave] || TEXTOS.pt[chave];
const tr = campo => campo[idioma] || campo.pt;

function trocarIdioma(novo) {
  idioma = novo;
  document.documentElement.lang = novo === "zh" ? "zh-CN" : novo;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  if (typeof renderizarLista === "function") renderizarLista();
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-idioma]").forEach(btn => {
    btn.addEventListener("click", () => trocarIdioma(btn.dataset.idioma));
  });
  trocarIdioma(idioma);
});
