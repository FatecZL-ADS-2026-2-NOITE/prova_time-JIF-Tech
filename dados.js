const EXPOSICOES = [
  {
    id: 1,
    nome: { pt: "Exposição principal", en: "Main Exhibition", zh: "主展览" },
    tipo: "longa", situacao: "ativa",
    descricao: {
      pt: "Apresenta o futebol como parte inseparável da identidade cultural brasileira. Foi totalmente renovada em 2024.",
      en: "Presents football as an inseparable part of Brazilian cultural identity. It was completely renovated in 2024.",
      zh: "将足球呈现为巴西文化认同中不可分割的一部分。该展览于2024年全面翻新。"
    },
    imagem: "img/exposicao1.jpg"
  },
  {
    id: 2,
    nome: { pt: "Trilhos da Bola", en: "Tracks of the Ball", zh: "足球轨道" },
    tipo: "itinerante", situacao: "ativa",
    descricao: {
      pt: "Percorre a história do futebol pelos caminhos da imigração e das estradas de ferro, que ajudaram a formar clubes, cidades e identidades.",
      en: "Traces the history of football along the paths of immigration and the railways, which helped shape clubs, cities and identities.",
      zh: "沿着移民和铁路开辟的道路追溯足球的历史，它们促成了俱乐部、城市和身份认同的形成。"
    },
    imagem: "img/exposicao2.jpg"
  },
  {
    id: 3,
    nome: { pt: "CONTRA-ATAQUE! As Mulheres do Futebol", en: "COUNTERATTACK! Women in Football", zh: "反击！足球场上的女性" },
    tipo: "itinerante", situacao: "encerrada",
    descricao: {
      pt: "Exposição itinerante sobre a presença e a luta das mulheres no futebol.",
      en: "Traveling exhibition about the presence and struggles of women in football.",
      zh: "关于女性在足球中的存在与抗争的巡回展览。"
    },
    imagem: "img/exposicao3.jpg"
  },
  {
    id: 4,
    nome: { pt: "Amarelinha", en: "Amarelinha (The Yellow Shirt)", zh: "Amarelinha（黄色球衣）" },
    tipo: "temporaria", situacao: "ativa",
    descricao: {
      pt: "Conta a origem da camisa amarela da Seleção Brasileira, que nem sempre vestiu amarelo.",
      en: "Tells the origin of the Brazilian national team's yellow shirt, since the team did not always wear yellow.",
      zh: "讲述巴西国家队黄色球衣的由来，而巴西队并非一直穿黄色球衣。"
    },
    imagem: "img/exposicao4.jpg"
  },
  {
    id: 5,
    nome: { pt: "Os Reis do Futebol: o Club Athletico Paulistano na Europa em 1925", en: "The Kings of Football: Club Athletico Paulistano in Europe in 1925", zh: "足球之王：1925年保利斯塔诺竞技俱乐部在欧洲" },
    tipo: "temporaria", situacao: "encerrada",
    descricao: {
      pt: "Conta a excursão do Club Athletico Paulistano pela Europa em 1925.",
      en: "Tells the story of Club Athletico Paulistano's tour of Europe in 1925.",
      zh: "讲述保利斯塔诺竞技俱乐部1925年欧洲巡回之旅的故事。"
    },
    imagem: "img/exposicao5.jpg"
  },
  {
    id: 6,
    nome: { pt: "Vozes da Várzea", en: "Voices of the Várzea", zh: "草根足球之声" },
    tipo: "temporaria", situacao: "encerrada",
    descricao: {
      pt: "Exposição sobre o futebol de várzea e as pessoas que fazem essa história.",
      en: "Exhibition about grassroots 'várzea' football and the people who make its history.",
      zh: "关于“várzea”草根足球及其参与者的展览。"
    },
    imagem: "img/exposicao6.jpg"
  },
  {
    id: 7,
    nome: { pt: "Rainhas de Copas", en: "Queens of the Cups", zh: "世界杯女王" },
    tipo: "temporaria", situacao: "encerrada",
    descricao: {
      pt: "Exposição sobre as mulheres e a Copa do Mundo de futebol feminino.",
      en: "Exhibition about women and the Women's World Cup.",
      zh: "关于女性与女足世界杯的展览。"
    },
    imagem: "img/exposicao7.jpg"
  },
  {
    id: 8,
    nome: { pt: "Pelé 80 – O Rei do Futebol", en: "Pelé 80 – The King of Football", zh: "贝利80岁：足球之王" },
    tipo: "temporaria", situacao: "encerrada",
    descricao: {
      pt: "Homenageia os 80 anos de Pelé, o Rei do Futebol.",
      en: "Honors the 80th birthday of Pelé, the King of Football.",
      zh: "纪念“足球之王”贝利80岁诞辰。"
    },
    imagem: "img/exposicao8.jpg"
  },
  {
    id: 9,
    nome: { pt: "22 em Campo", en: "22 on the Pitch", zh: "场上的22人" },
    tipo: "temporaria", situacao: "encerrada",
    descricao: {
      pt: "Aproxima o futebol e o Modernismo brasileiro.",
      en: "Brings football and Brazilian Modernism together.",
      zh: "将足球与巴西现代主义联系起来。"
    },
    imagem: "img/exposicao9.jpg"
  },
  {
    id: 10,
    nome: { pt: "Futebol de brincar, futebol de colecionar", en: "Playing Football, Collecting Football", zh: "玩足球，收藏足球" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Mergulha na memória afetiva dos brinquedos ligados ao futebol.",
      en: "Dives into the emotional memories of football-related toys.",
      zh: "深入探索与足球相关玩具的情感记忆。"
    },
    imagem: "img/exposicao10.jpg"
  },
  {
    id: 11,
    nome: { pt: "Pacaembu, o estádio monumento", en: "Pacaembu, the Monument Stadium", zh: "帕卡恩布，纪念碑式体育场" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Conta a história da construção do estádio do Pacaembu, numa São Paulo bem diferente da atual.",
      en: "Tells the story of how Pacaembu Stadium was built in a São Paulo very different from today's.",
      zh: "讲述帕卡恩布体育场在与今天截然不同的圣保罗建成的故事。"
    },
    imagem: "img/exposicao11.jpg"
  },
  {
    id: 12,
    nome: { pt: "Chuteiras: a evolução do futebol na ponta dos pés", en: "Football Boots: The Evolution of the Game", zh: "足球鞋：足球运动的演变" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Mostra a evolução das chuteiras, das mais antigas às mais modernas.",
      en: "Shows how football boots evolved, from the oldest to the most modern.",
      zh: "展示足球鞋从最早到最新的演变。"
    },
    imagem: "img/exposicao12.jpg"
  },
  {
    id: 13,
    nome: { pt: "Primeiro Mundial de Mulheres na China", en: "First Women's World Cup in China", zh: "中国首届女子世界杯" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Conta a primeira participação da Seleção Brasileira feminina em um Mundial, na China, em 1988.",
      en: "Tells the story of the Brazilian women's national team's first World Cup, in China in 1988.",
      zh: "讲述巴西女子国家队1988年在中国首次参加世界杯的故事。"
    },
    imagem: "img/exposicao13.jpg"
  },
  {
    id: 14,
    nome: { pt: "Memórias da Copa de 1970", en: "Memories of the 1970 World Cup", zh: "1970年世界杯的回忆" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Lembra o apoio da torcida mexicana à Seleção Brasileira na Copa de 1970.",
      en: "Recalls the Mexican fans' support for the Brazilian team at the 1970 World Cup.",
      zh: "回顾墨西哥球迷在1970年世界杯上对巴西队的支持。"
    },
    imagem: "img/exposicao14.jpg"
  },
  {
    id: 15,
    nome: { pt: "1982: os 40 anos da Seleção dos sonhos", en: "1982: 40 Years of the Dream Team", zh: "1982年：梦之队40周年" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Relembra a Seleção Brasileira de 1982, que marcou o futebol nacional mesmo com a derrota para a Itália.",
      en: "Recalls the 1982 Brazilian team, which left its mark on national football despite losing to Italy.",
      zh: "回顾1982年的巴西国家队，尽管输给意大利，它仍在国家足球史上留下印记。"
    },
    imagem: "img/exposicao15.jpg"
  },
  {
    id: 16,
    nome: { pt: "Lea Campos, a primeira árbitra", en: "Lea Campos, the First Female Referee", zh: "莉娅·坎波斯，首位女裁判" },
    tipo: "online", situacao: "ativa",
    descricao: {
      pt: "Conta a história de Lea Campos, que enfrentou proibições e preconceito até se tornar a primeira mulher árbitra de futebol.",
      en: "Tells the story of Lea Campos, who faced bans and prejudice to become the first woman football referee.",
      zh: "讲述莉娅·坎波斯冲破禁令与偏见、成为首位女足球裁判的故事。"
    },
    imagem: "img/exposicao16.jpg"
  }
];
const FONTE_MUSEU = {
  pt: "Fonte: site oficial do Museu do Futebol. Confira antes da visita.",
  en: "Source: Museu do Futebol official website. Check before your visit.",
  zh: "来源：足球博物馆官方网站。参观前请再次确认。"
};

const DADOS_FAQ = {
  horario: {
    pt: { texto: "O museu funciona de terça a domingo, das 9h às 18h, com entrada permitida até as 17h. Na primeira terça-feira de cada mês, o horário vai até as 21h, com entrada até as 20h.", fonte: FONTE_MUSEU.pt },
    en: { texto: "The museum is open Tuesday to Sunday, from 9 a.m. to 6 p.m., with entry allowed until 5 p.m. On the first Tuesday of each month, it stays open until 9 p.m., with entry until 8 p.m.", fonte: FONTE_MUSEU.en },
    zh: { texto: "博物馆周二至周日 9:00–18:00 开放，17:00 前可入场。每月第一个周二开放至 21:00，20:00 前可入场。", fonte: FONTE_MUSEU.zh }
  },
  ingresso: {
    pt: { texto: "O ingresso custa R$ 24,00 (inteira) e R$ 12,00 (meia-entrada).", fonte: FONTE_MUSEU.pt },
    en: { texto: "The ticket costs R$ 24.00 (full price) and R$ 12.00 (half price).", fonte: FONTE_MUSEU.en },
    zh: { texto: "全价票 24 雷亚尔，半价票 12 雷亚尔。", fonte: FONTE_MUSEU.zh }
  },
  gratuidade: {
    pt: { texto: "A entrada é gratuita para todos às terças-feiras e para crianças até 7 anos. Existem outras gratuidades, como a de pessoas com deficiência e profissionais da rede pública de ensino. Veja os documentos exigidos na página de ingressos do museu.", fonte: FONTE_MUSEU.pt },
    en: { texto: "Admission is free for everyone on Tuesdays and for children up to 7 years old. Other free admission categories exist, such as people with disabilities and public school professionals. Check the required documents on the museum's tickets page.", fonte: FONTE_MUSEU.en },
    zh: { texto: "周二所有人免费入场，7岁以下儿童免费。另有其他免费类别，例如残障人士和公立学校教职人员。所需证件请查看博物馆的票务页面。", fonte: FONTE_MUSEU.zh }
  },
  endereco: {
    pt: { texto: "Praça Charles Miller, s/n, no Estádio Paulo Machado de Carvalho (Pacaembu), em São Paulo/SP.", fonte: FONTE_MUSEU.pt },
    en: { texto: "Praça Charles Miller, s/n, inside the Paulo Machado de Carvalho Stadium (Pacaembu), in São Paulo, SP.", fonte: FONTE_MUSEU.en },
    zh: { texto: "地址：圣保罗市帕卡恩布，保罗·马查多·德·卡瓦略体育场内，Praça Charles Miller, s/n。", fonte: FONTE_MUSEU.zh }
  },
  acessibilidade: {
    pt: { texto: "O museu tem uma página de acessibilidade e oferece visitas em Libras. Consulte os detalhes e a programação no site oficial.", fonte: FONTE_MUSEU.pt },
    en: { texto: "The museum has an accessibility page and offers visits in Libras (Brazilian Sign Language). See details and the schedule on the official website.", fonte: FONTE_MUSEU.en },
    zh: { texto: "博物馆设有无障碍专页，并提供巴西手语（Libras）导览。详情和活动安排请查看官方网站。", fonte: FONTE_MUSEU.zh }
  },
  contato: {
    pt: { texto: "Telefone (11) 3664-3848 ou e-mail contato@museudofutebol.org.br. O atendimento administrativo é de segunda a sexta, das 9h às 18h.", fonte: FONTE_MUSEU.pt },
    en: { texto: "Phone (11) 3664-3848 or e-mail contato@museudofutebol.org.br. Administrative service is Monday to Friday, 9 a.m. to 6 p.m.", fonte: FONTE_MUSEU.en },
    zh: { texto: "电话 (11) 3664-3848，或发送邮件至 contato@museudofutebol.org.br。行政服务时间为周一至周五 9:00–18:00。", fonte: FONTE_MUSEU.zh }
  }
};
