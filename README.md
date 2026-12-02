# Vitrine 2.0 – Museu do Futebol (JIF Tech)

Projeto Integrador da Fatec Zona Leste (Análise e Desenvolvimento de Sistemas), prof. Rodrigo dos Santos Faustino.

Site em HTML, CSS e JavaScript puros, sem backend e sem `localStorage`, com as exposições do Museu do Futebol em uma vitrine com busca, filtros, detalhe e perguntas frequentes, em português, inglês e mandarim.

## Cliente

Museu do Futebol (Pacaembu, São Paulo), cliente real. A entrevista foi feita por e-mail em 19/11/2026 com Ademir Takara, bibliotecário do museu, que autorizou o uso das respostas neste trabalho.

## Integrantes e divisão do trabalho

| Integrante | O que fez |
|---|---|
| Isabella Tiemi Sasaki Nakadomari | Organização, `dados.js`, `idiomas.js`, traduções para inglês e mandarim, documentação e README |
| Felipe de Souza França | JavaScript (busca, filtros, detalhe e perguntas frequentes) e CSS |
| João Vitor Vieira | HTML |

## Como abrir

Abra o arquivo `index.html`, que está na raiz do repositório, com duplo clique. Não precisa de servidor nem de instalação.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal (vitrine) |
| `como-fizemos.html` | Página que conta o cliente, a entrevista, os requisitos e a equipe |
| `style.css` | Estilos |
| `script.js` | Busca, filtros, detalhe, perguntas frequentes e troca de idioma |
| `dados.js` | Exposições (`EXPOSICOES`) e perguntas frequentes (`DADOS_FAQ`), em pt, en e zh |
| `idiomas.js` | Textos da interface em pt, en e zh (`TEXTOS_UI`) |
| `img/` | Imagens das exposições |

## Como adicionar uma exposição

Acrescente um objeto no fim do array `EXPOSICOES`, em `dados.js`, com `id`, `nome`, `tipo`, `situacao`, `descricao` e `imagem`. Ela aparece no site sem mexer em mais nada.

## Funcionalidades

- Informações da visita (horário, ingresso e gratuidades) na tela inicial
- Busca por nome e filtro por tipo (longa duração, itinerante, temporária e online)
- Botão "Somente em exibição"
- Detalhe de cada exposição
- Perguntas frequentes com botões e respostas fixas (versão simplificada do chat em tempo real sugerido pelo museu)
- Português, inglês e mandarim

## Organização

- Kanban: https://github.com/orgs/FatecZL-ADS-2026-2-NOITE/projects/41
- Documento: https://drive.google.com/file/d/1P2b_q_EUE3P-Z6EOKiJ_8enRDpCMzZ3o/view?usp=drivesdk
(OBS: O documento está em pdf pois o arquivo referido não foi encontrado, mesmo após muita procura)

## Fontes

Conteúdo
- Museu do Futebol – Exposições (base do `dados.js`): https://museudofutebol.org.br/exposicoes/
- Museu do Futebol – Site oficial (horário, ingressos, gratuidades, endereço, acessibilidade e contato): https://museudofutebol.org.br/
- Entrevista por e-mail com Ademir Takara, bibliotecário do museu, concedida a Isabella Tiemi Sasaki Nakadomari em 19/11/2026.

Documentação técnica
- MDN Web Docs – URLSearchParams: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
- MDN Web Docs – Document.querySelector(): https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
- MDN Web Docs – EventTarget.addEventListener(): https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
- MDN Web Docs – lang (atributo global): https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang

Acessibilidade
- W3C – Web Content Accessibility Guidelines (WCAG) 2.2: https://www.w3.org/TR/WCAG22/
- W3C – WAI-ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/

## Histórico

A versão 1.0 (Desafio 01) foi o Guia de Pontos Turísticos de Mogi das Cruzes. A versão 2.0 troca o tema para o Museu do Futebol e corrige os pontos do feedback do Desafio 01.
