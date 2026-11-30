/**
 * Tutoriais de primeira visita de cada página do painel.
 *
 * Cada passo aponta para um elemento marcado com `data-tour="..."` na página.
 * Passo sem `target` aparece no meio da tela. Passo cujo elemento não existe na tela
 * (ex.: botão só de administrador, lista ainda vazia) é pulado automaticamente.
 * `target` pode ser uma lista: vale o primeiro elemento visível (ex.: menu lateral no
 * computador ou botão ☰ no celular).
 */

export interface TourContext {
  title: string;
  description?: string;
  isAdmin: boolean;
}

export interface TourStep {
  target?: string | string[];
  title: string;
  body: string | ((context: TourContext) => string);
  adminOnly?: boolean;
}

export interface Tour {
  id: string;
  steps: TourStep[];
}

const helpStep: TourStep = {
  target: "help",
  title: "Quer ver esta explicação de novo?",
  body: "É só clicar neste botão de ajuda (?), em qualquer página. Ele mostra de novo o passo a passo daquela página."
};

const dashboard: Tour = {
  id: "dashboard",
  steps: [
    {
      title: "Bem-vindo(a) ao D Player!",
      body: "Este é o painel onde você escolhe o que aparece nas TVs. Vamos fazer um passeio rápido pela tela. Use os botões “Próximo” e “Voltar”, ou “Pular tutorial” se já souber usar."
    },
    {
      target: ["sidebar", "menu-button"],
      title: "Menu principal",
      body: "Por aqui você chega em todas as partes do sistema:\n• Terminais: as suas TVs.\n• Mídias: vídeos, fotos e outros conteúdos.\n• Grupos: pastas que juntam várias mídias.\n• Biblioteca: conteúdos prontos para usar.\n• Relatórios: quantas vezes cada conteúdo passou.\nNo celular, toque no botão de três risquinhos (☰) para abrir este menu."
    },
    {
      target: "dash-online",
      title: "Quantas TVs estão funcionando",
      body: "Mostra quantas TVs estão ligadas e conectadas à internet agora (online). Uma TV desligada ou sem internet aparece como offline."
    },
    {
      target: "dash-plays",
      title: "Exibições no mês",
      body: "Quantas vezes os seus conteúdos passaram nas TVs neste mês. O gráfico de barrinhas compara com os meses anteriores."
    },
    {
      target: "dash-stats",
      title: "Resumo em números",
      body: "Total de TVs (terminais), de mídias e de grupos que você tem, e quantas exibições houve no mês passado."
    },
    {
      target: "dash-favorites",
      title: "TVs favoritas",
      body: "As TVs que você marcar com a estrela aparecem aqui, para achar rápido. Clique no nome de uma TV para abri-la."
    },
    {
      target: "notifications",
      title: "Sininho de avisos",
      body: "Aqui aparecem avisos importantes, por exemplo quando uma TV fica sem internet. O número vermelho diz quantos avisos existem. Clique para ver."
    },
    {
      target: "user-menu",
      title: "Seu nome",
      body: "Clique no seu nome para abrir “Meu perfil” (trocar foto e senha) ou para “Sair” do sistema."
    },
    helpStep
  ]
};

const screens: Tour = {
  id: "screens",
  steps: [
    {
      title: "Terminais são as suas TVs",
      body: "Cada terminal é uma TV com o aparelhinho (TV box) do D Player. Nesta página você vê todas as TVs e se elas estão funcionando."
    },
    {
      target: "screens-filters",
      title: "Filtrar e buscar",
      body: "Clique em “Online” para ver só as TVs funcionando, ou em “Offline” para ver as desligadas ou sem internet. Na caixa “Buscar” você pode digitar o nome de uma TV."
    },
    {
      target: "screens-new",
      adminOnly: true,
      title: "Cadastrar uma TV nova",
      body: "Clique em “Novo terminal”, preencha o nome e salve. O sistema mostra um código: digite esse código no aplicativo da TV para ligá-la a este painel."
    },
    {
      target: "screens-table",
      title: "Lista de TVs",
      body: "Cada linha é uma TV.\n• Status verde (Online) = funcionando.\n• Status vermelho (Offline) = desligada ou sem internet.\n• “Programação” mostra quantos itens passam nela.\nClique em uma linha para abrir a TV e mudar o que passa nela.\nAs mudanças chegam na TV em até 15 minutos."
    },
    {
      target: "screens-actions",
      title: "Botões de cada TV",
      body: "A estrela marca a TV como favorita (ela aparece na página Início). O lápis edita os dados da TV. Também há botões para duplicar e excluir. Cuidado: excluir não tem volta."
    },
    helpStep
  ]
};

const screenDetail: Tour = {
  id: "screen-detail",
  steps: [
    {
      title: "Página de uma TV",
      body: "Aqui você escolhe o que passa nesta TV e confere se ela está funcionando direitinho."
    },
    {
      target: "screen-header",
      title: "Informações da TV",
      body: "Nome da TV, se está Online, se está com som e a versão do aplicativo. Se aparecer um código em amarelo, a TV ainda não foi ativada: digite esse código no aplicativo da TV."
    },
    {
      target: "screen-playlist",
      title: "Lista de reprodução (a parte mais importante)",
      body: "É o que passa nesta TV, na ordem de cima para baixo. Depois do último item, a TV volta para o primeiro.\n• Setinhas para cima e para baixo: mudam a ordem.\n• Lixeira vermelha: tira o item da lista (a mídia não é apagada do sistema)."
    },
    {
      target: "screen-add",
      title: "Colocar algo na TV",
      body: "Clique em “Incluir mídia”. Escolha entre Mídias, Grupos ou Biblioteca, marque as caixinhas do que quiser e clique em “Incluir”."
    },
    {
      target: "screen-save",
      title: "Não esqueça de salvar!",
      body: "Depois de mexer na lista, clique em “Salvar”. Só depois disso a TV recebe a mudança — pode levar alguns minutos para aparecer na tela."
    },
    {
      target: "screen-tabs",
      title: "Abas da TV",
      body: "• Visão geral: gráfico de exibições e a situação do aparelho.\n• Controle remoto: veja o que está passando e mande comandos para a TV, como se estivesse com o controle na mão.\n• Eventos: histórico do que aconteceu com a TV."
    },
    {
      target: "screen-notes",
      title: "Anotações",
      body: "Espaço livre para guardar informações desta TV, como o telefone do responsável ou a senha do Wi-Fi do local. Depois de escrever, clique em “Salvar anotações”."
    },
    helpStep
  ]
};

const media: Tour = {
  id: "media",
  steps: [
    {
      title: "Mídias",
      body: "Aqui ficam todos os vídeos, fotos e conteúdos que podem passar nas TVs. É como a sua galeria de fotos."
    },
    {
      target: "media-new",
      title: "Adicionar uma mídia",
      body: "Clique em “Nova mídia” e escolha o tipo:\n• Vídeo / Imagem: um arquivo do computador ou do celular.\n• Link do YouTube ou de um site.\n• Conteúdos automáticos, como hora certa, clima e cotação."
    },
    {
      target: "media-filters",
      title: "Encontrar uma mídia",
      body: "Digite parte do nome na caixa de busca, ou escolha um tipo na lista, para achar rápido."
    },
    {
      target: "media-table",
      title: "Sua lista de mídias",
      body: "Clique no nome para editar.\n• Duração: quanto tempo fica na tela.\n• Terminais: em quantas TVs ela passa.\n• Agendamento: “Sempre” ou só em certos dias e horários.\nPara apagar várias de uma vez, marque as caixinhas da esquerda e clique em “Excluir”."
    },
    {
      title: "Como mandar para as TVs",
      body: "Ao criar ou editar uma mídia, use o campo “Incluir nos terminais” para marcar em quais TVs ela vai passar, e clique em salvar. Também dá para fazer isso pela página de cada TV."
    },
    helpStep
  ]
};

const playlists: Tour = {
  id: "playlists",
  steps: [
    {
      title: "Grupos",
      body: "Um grupo é como uma pasta que junta várias mídias. Ex.: “Promoções de Natal”. Assim você coloca todas numa TV de uma vez, em vez de uma por uma."
    },
    {
      target: "playlists-new",
      title: "Criar um grupo",
      body: "Clique em “Novo grupo”, dê um nome, escolha as mídias que fazem parte dele e, em “Incluir nos terminais”, marque as TVs onde ele vai passar. Depois salve."
    },
    {
      target: "playlists-table",
      title: "Seus grupos",
      body: "Clique no nome para editar. “Ativo” quer dizer que o grupo está passando; um grupo inativo não aparece nas TVs. Excluir um grupo não apaga as mídias dele."
    },
    helpStep
  ]
};

const library: Tour = {
  id: "library",
  steps: [
    {
      title: "Biblioteca",
      body: "Conteúdos prontos, feitos para você usar à vontade. É só escolher e colocar nas suas TVs."
    },
    {
      target: "library-publish",
      title: "Publicar conteúdo",
      body: "Como administrador da plataforma, por aqui você publica conteúdos para todos os clientes."
    },
    {
      target: "library-dynamic",
      title: "Conteúdos que se atualizam sozinhos",
      body: "Hora certa, cotação, clima, notícias, frases e feriados. Clique em “Incluir”, marque as TVs e confirme."
    },
    {
      target: "library-groups",
      title: "Pacotes de conteúdo",
      body: "Clique na imagem (botão de play) para ver como ficam antes. Para mandar para as TVs, clique em “Incluir nos terminais”, marque as TVs e confirme."
    },
    helpStep
  ]
};

const reports: Tour = {
  id: "reports",
  steps: [
    {
      title: "Relatórios",
      body: "Aqui você confere quantas vezes cada conteúdo passou nas TVs. Serve, por exemplo, para mostrar a um anunciante que o anúncio dele foi exibido."
    },
    {
      target: "reports-filters",
      title: "Escolha o que quer ver",
      body: "Escolha as datas em “De” e “Até”. Se quiser, filtre por uma mídia, um grupo, uma TV ou uma empresa. Deixando “Todos”, o relatório mostra tudo."
    },
    {
      target: "reports-generate",
      title: "Gerar relatório",
      body: "Clique em “Gerar relatório”. Aparecem os números (exibições, dias e tempo em tela), um gráfico por dia e a lista por TV."
    },
    {
      target: "reports-export",
      title: "Baixar o relatório",
      body: "Clique em PDF ou Excel para baixar o relatório e enviar ou imprimir."
    },
    helpStep
  ]
};

const widgets: Tour = {
  id: "widgets",
  steps: [
    {
      title: "Conteúdos dinâmicos",
      body: ({ title, description }) =>
        `Você está em “${title}”. ${description ?? ""}\nConteúdos dinâmicos se atualizam sozinhos na TV. Todos os itens do menu “Conteúdos dinâmicos” funcionam do mesmo jeito.`
    },
    {
      target: "widget-list",
      title: "Os que você já criou",
      body: "Lista do que você já criou deste tipo, e em quantas TVs cada um passa. Clique em um para editar. Em “Modelos prontos” (quando houver), clique em “Usar” para começar de um modelo."
    },
    {
      target: "widget-new",
      title: "Criar um novo",
      body: "Clique em “Novo” para criar."
    },
    {
      target: "widget-editor",
      title: "Preencher e salvar",
      body: "Preencha os campos e escolha as cores. Do lado aparece a “Prévia ao vivo”, mostrando como vai ficar na TV. No fim, em “Incluir nos terminais”, marque as TVs e clique em “Salvar”."
    },
    helpStep
  ]
};

const settings: Tour = {
  id: "settings",
  steps: [
    {
      title: "Configurações",
      body: ({ isAdmin }) =>
        isAdmin
          ? "Aqui você ajusta a aparência das TVs e do painel, e os dados do seu perfil."
          : "Aqui você muda os dados do seu perfil: nome, foto e senha."
    },
    {
      target: "settings-tabs",
      adminOnly: true,
      title: "Abas das configurações",
      body: "• Barra de rodapé: a faixa na parte de baixo da TV, com hora, clima e frases.\n• Marca e telas: logotipo e imagens da tela de abertura.\n• Aplicativo da TV: link para instalar e atualizar o app nas TVs.\n• Meu perfil: seu nome, foto e senha."
    },
    {
      target: "settings-content",
      title: "Mudar e salvar",
      body: "Altere o que quiser e clique no botão “Salvar” desta parte. Para trocar a senha (em Meu perfil), digite a senha atual e depois a nova."
    },
    helpStep
  ]
};

const users: Tour = {
  id: "users",
  steps: [
    {
      title: "Usuários",
      body: "Pessoas que podem entrar neste painel. Cada pessoa tem o próprio e-mail e senha."
    },
    {
      target: "users-new",
      title: "Dar acesso a alguém",
      body: "Clique em “Novo usuário”, preencha nome, e-mail e senha.\n• Administrador: pode fazer tudo.\n• Operador: cuida do conteúdo das TVs.\nCom “Restringir terminais”, a pessoa só vê as TVs que você marcar."
    },
    {
      target: "users-table",
      title: "Lista de usuários",
      body: "Clique no lápis para mudar os dados ou desativar o acesso de alguém. “Último acesso” mostra quando a pessoa entrou pela última vez."
    },
    helpStep
  ]
};

const companies: Tour = {
  id: "companies",
  steps: [
    {
      title: "Empresas",
      body: "Cadastre aqui os anunciantes e lojas donos das mídias e das TVs. Isso ajuda a organizar e a filtrar os relatórios por empresa."
    },
    {
      target: "companies-new",
      title: "Cadastrar empresa",
      body: "Clique em “Nova empresa”, preencha o nome (e, se quiser, CNPJ/CPF, contato e telefone) e salve."
    },
    {
      target: "companies-table",
      title: "Lista de empresas",
      body: "Clique no lápis para editar. Excluir uma empresa não apaga as TVs nem as mídias dela."
    },
    helpStep
  ]
};

const accounts: Tour = {
  id: "accounts",
  steps: [
    {
      title: "Clientes",
      body: "Contas dos seus clientes. Cada cliente tem as próprias TVs, mídias e usuários, separados dos seus."
    },
    {
      target: "accounts-new",
      title: "Novo cliente",
      body: "Clique em “Novo cliente”, preencha o nome do cliente e os dados do administrador dele (nome, e-mail e senha inicial)."
    },
    {
      target: "accounts-table",
      title: "Lista de clientes",
      body: "Use “Entrar na conta” para mexer nas TVs de um cliente, ou o lápis para editar limites e bloquear o acesso. Um cliente bloqueado não entra no painel, mas as TVs dele continuam passando."
    },
    helpStep
  ]
};

/** Escolhe o tutorial pela rota da página. */
export function getTourForPath(pathname: string): Tour | null {
  if (pathname === "/dashboard" || pathname === "/") return dashboard;
  if (pathname === "/screens") return screens;
  if (pathname.startsWith("/screens/")) return screenDetail;
  if (pathname === "/media") return media;
  if (pathname === "/playlists") return playlists;
  if (pathname === "/library") return library;
  if (pathname === "/reports") return reports;
  if (pathname.startsWith("/widgets/")) return widgets;
  if (pathname === "/settings") return settings;
  if (pathname === "/users") return users;
  if (pathname === "/companies") return companies;
  if (pathname === "/accounts") return accounts;
  return null;
}
