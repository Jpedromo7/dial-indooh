/**
 * Textos do conteúdo "Frase do dia". Escritos para soar como gente de verdade falando,
 * não como cartaz motivacional genérico. Citações levam o autor.
 */

type Quote = { text: string; author?: string };
type QandA = { q: string; a: string };

export const MOTIVATIONAL: Quote[] = [
  { text: "Não é preciso ver a escada inteira. Basta dar o primeiro passo.", author: "Martin Luther King Jr." },
  { text: "Tudo parece impossível até que seja feito.", author: "Nelson Mandela" },
  { text: "Sorte é o que acontece quando a preparação encontra a oportunidade.", author: "Sêneca" },
  { text: "Somos o que fazemos repetidamente.", author: "Will Durant, sobre Aristóteles" },
  { text: "Feito é melhor que perfeito." },
  { text: "Tente outra vez. Erre outra vez. Erre melhor.", author: "Samuel Beckett" },
  { text: "A vida é como andar de bicicleta: para manter o equilíbrio, é preciso seguir em frente.", author: "Albert Einstein" },
  { text: "Quem quer fazer alguma coisa encontra um meio. Quem não quer encontra uma desculpa.", author: "Provérbio árabe" },
  { text: "O que a gente não muda, a gente escolhe.", author: "Mario Sergio Cortella" },
  { text: "Tudo vale a pena se a alma não é pequena.", author: "Fernando Pessoa" },
  { text: "Não sabendo que era impossível, foi lá e fez.", author: "Jean Cocteau" },
  { text: "O sucesso é ir de fracasso em fracasso sem perder o entusiasmo.", author: "Winston Churchill" },
  { text: "Faça o que puder, com o que tiver, onde estiver.", author: "Theodore Roosevelt" },
  { text: "A gente não faz amigos, reconhece-os.", author: "Vinicius de Moraes" },
  { text: "O homem que move uma montanha começa carregando pequenas pedras.", author: "Confúcio" },
  { text: "Não importa o quão devagar você vá, desde que não pare.", author: "Confúcio" },
  { text: "Viver é a coisa mais rara do mundo. A maioria das pessoas apenas existe.", author: "Oscar Wilde" },
  { text: "O otimista erra tanto quanto o pessimista, mas se diverte muito mais." },
  { text: "A persistência é o caminho do êxito.", author: "Charles Chaplin" },
  { text: "Não conte os dias. Faça os dias contarem.", author: "Muhammad Ali" },
  { text: "Eu odiei cada minuto de treino, mas pensava: sofra agora e viva o resto da vida como campeão.", author: "Muhammad Ali" },
  { text: "Talento ganha jogos, mas trabalho em equipe ganha campeonatos.", author: "Michael Jordan" },
  { text: "Errei mais de 9 mil arremessos na carreira. É por isso que tive sucesso.", author: "Michael Jordan" },
  { text: "No que diz respeito ao empenho, ao compromisso, ao esforço, à dedicação, não existe meio-termo.", author: "Ayrton Senna" },
  { text: "Bom humor é meio caminho andado." },
  { text: "Devagar também é rápido, desde que seja todo dia." },
  { text: "Domingo de manhã é ótimo pra começar. Segunda também. Hoje melhor ainda." },
  { text: "Café, uma boa conversa e um dia por vez." }
];

export const CURIOSITIES: string[] = [
  "O coração humano bate cerca de 100 mil vezes por dia.",
  "O Brasil tem a maior biodiversidade de plantas do mundo.",
  "Mel guardado em pote fechado praticamente não estraga. Já acharam mel comestível em tumbas egípcias.",
  "Polvos têm três corações e sangue azul.",
  "Girafas dormem, em média, menos de duas horas por dia.",
  "O olho humano distingue cerca de 10 milhões de cores.",
  "Uma nuvem de chuva comum pode pesar mais de 500 toneladas.",
  "O Rio Amazonas despeja no mar mais água que os sete rios seguintes juntos.",
  "Golfinhos dormem com metade do cérebro de cada vez.",
  "O Brasil é o maior produtor de café do mundo há mais de 150 anos.",
  "Um raio é cerca de cinco vezes mais quente que a superfície do Sol.",
  "Borboletas sentem o gosto com os pés.",
  "O corpo humano tem mais de 600 músculos.",
  "A luz do Sol leva cerca de 8 minutos para chegar até aqui.",
  "Flamingos ficam rosados por causa do que comem. Nascem cinza.",
  "A Torre Eiffel cresce até 15 cm no verão, por causa da dilatação do ferro.",
  "O cérebro gasta mais ou menos a energia de uma lâmpada de 20 watts.",
  "Nos cavalos-marinhos, quem fica grávido é o macho.",
  "O Pantanal é a maior planície alagável do planeta.",
  "Gatos passam cerca de 70% da vida dormindo.",
  "Botanicamente, a banana é uma baga. O morango não.",
  "A Lua se afasta da Terra cerca de 3,8 cm por ano.",
  "Os astecas usavam sementes de cacau como dinheiro.",
  "Elefantes se reconhecem no espelho.",
  "Águas-vivas existem há mais tempo que os dinossauros.",
  "O litoral brasileiro tem mais de 7 mil quilômetros.",
  "O osso mais forte do corpo é o fêmur.",
  "O menor osso do corpo fica dentro do ouvido e mede uns 3 milímetros.",
  "Um espirro pode passar dos 100 km/h.",
  "Você é cerca de 1 cm mais alto de manhã do que à noite.",
  "Os dentes são a única parte do corpo que não se regenera.",
  "O som viaja cerca de quatro vezes mais rápido dentro da água.",
  "Formigas não dormem como a gente: tiram centenas de cochilos de um minuto por dia.",
  "O Brasil tem mais de 6 mil espécies de borboletas.",
  "Um polvo consegue passar por qualquer buraco maior que o próprio bico.",
  "Vênus gira tão devagar que um dia lá dura mais que um ano.",
  "As impressões digitais dos coalas são quase iguais às humanas.",
  "O Maracanã já recebeu cerca de 200 mil pessoas na final da Copa de 1950.",
  "Pelé marcou mais de mil gols na carreira.",
  "A pimenta não é quente: ela engana um sensor de calor da língua.",
  "Abacaxi leva cerca de dois anos para ficar pronto para a colheita.",
  "O músculo que mais trabalha no corpo é o do coração. Ele não tira férias.",
  "Bocejar é contagioso até entre espécies: cães bocejam quando veem o dono bocejar.",
  "O Saara já foi verde, com lagos e girafas, há uns 6 mil anos.",
  "Rir de verdade aumenta a frequência cardíaca como um exercício leve."
];

export const HEALTH_TIPS: string[] = [
  "Sede já é sinal de leve desidratação. Deixa a garrafinha por perto.",
  "Trabalha sentado? Levanta a cada hora nem que seja pra pegar água.",
  "Dormir mal estraga treino, humor e fome. Tenta deitar no mesmo horário.",
  "Metade do prato com verdura e legume já resolve muita coisa.",
  "30 minutos de caminhada por dia fazem bem pro coração. Pode ser picado em três de 10.",
  "Protetor solar todo dia, inclusive nublado. O UV atravessa as nuvens.",
  "Menos sal, mais tempero: alho, cebola, limão e ervas fazem o serviço.",
  "Carteira de vacinação em dia também é cuidar da saúde.",
  "Ansiedade apertou? Puxa o ar em 4 segundos, segura 4, solta em 6.",
  "Celular na cama atrasa o sono. Dá meia hora de folga antes de dormir.",
  "Comer devagar ajuda a perceber a hora de parar.",
  "Escada em vez de elevador: treino grátis no meio do dia.",
  "Dentista uma vez por ano evita a visita de emergência.",
  "Refrigerante todo dia pesa. Água com limão ou chá gelado sem açúcar são boas trocas.",
  "Tela na altura dos olhos poupa o pescoço.",
  "Exame de rotina é pra quem está bem. É assim que se continua bem.",
  "Conversar com alguém de confiança também é cuidar da saúde.",
  "O melhor exercício é aquele que você consegue manter.",
  "Ultraprocessado de vez em quando tudo bem. Todo dia é que complica.",
  "Dia quente e treino puxado pedem água em dobro.",
  "Regra 20-20-20: a cada 20 minutos de tela, olhe 20 segundos pra algo a 6 metros.",
  "Lave frutas e verduras antes de comer, mesmo as que vão ser descascadas.",
  "Açúcar se reduz aos poucos. Em umas semanas o paladar acostuma.",
  "Fio dental todo dia. Escova sozinha não alcança entre os dentes.",
  "Remédio sem orientação pode mascarar o problema. Pergunte antes.",
  "Proteína em todas as refeições ajuda na recuperação muscular.",
  "Músculo se constrói no descanso. Dormir também é treino.",
  "Café antes do treino ajuda muita gente. Depois das 16h pode atrapalhar o sono.",
  "Alongamento leve depois do treino ajuda a voltar ao normal com calma.",
  "Comer fruta inteira sacia mais que tomar o suco dela."
];

/** Avisos da casa para academias. Tom de recepcionista gente boa, não de placa de repartição. */
export const GYM_RULES: string[] = [
  "Anilha não tem perna. Leva ela de volta pro suporte.",
  "Terminou? Tira as anilhas da barra. O próximo agradece.",
  "Halter tem casa. Na ordem do peso, por favor.",
  "Toalha no banco: higiene que todo mundo vê.",
  "Usou o aparelho? Passa um papel com álcool. Leva 10 segundos.",
  "Entre uma série e outra, deixa o colega revezar.",
  "Descanso entre séries não é hora de rolar o feed sentado no aparelho.",
  "Peso no chão faz barulho e estraga o piso. Desce com controle.",
  "Na dúvida sobre o exercício, chama um professor. É pra isso que a gente está aqui.",
  "Técnica primeiro, carga depois.",
  "Tontura, dor no peito ou falta de ar: para e chama alguém da equipe.",
  "Fone no volume que só você escuta.",
  "Colchonete, corda e elástico: usou, guardou.",
  "Mochila no guarda-volumes deixa o caminho livre pra todo mundo.",
  "Barra carregada sem presilha é acidente esperando acontecer.",
  "Aparelho com defeito? Avisa na recepção que a gente resolve.",
  "Tênis fechado e roupa de treino. Chinelo fica pra praia.",
  "Deixa o aparelho do jeito que você gostaria de encontrar.",
  "Filmando seu treino? Cuidado pra não pegar os outros alunos.",
  "Bom dia, boa tarde, boa noite. Educação também conta ponto no treino.",
  "Garrafinha cheia antes de começar o treino.",
  "Aquecimento de 5 minutos evita semanas de molho.",
  "Achou algo esquecido? Deixa na recepção."
];

/** Motivação de treino, com a cara de conversa de academia. */
export const GYM_MOTIVATION: Quote[] = [
  { text: "O treino mais difícil é aquele que você não fez." },
  { text: "Você não precisa estar animado. Precisa só aparecer." },
  { text: "Ninguém se arrepende de ter treinado. De ter faltado, sempre." },
  { text: "Segunda, quarta e sexta: o corpo agradece. Terça e quinta também." },
  { text: "Treino ruim ainda é melhor que treino nenhum." },
  { text: "A primeira semana é a mais chata. Depois vira hábito." },
  { text: "Hoje é dia de perna. Não adianta fingir que esqueceu." },
  { text: "Uma série de cada vez. Uma repetição de cada vez." },
  { text: "Comparar seu começo com o meio de alguém não é justo com você." },
  { text: "Resultado é chato: demora. Mas chega." },
  { text: "A balança não mede força, disposição nem sono bom." },
  { text: "Quem treina por saúde nunca está atrasado." },
  { text: "Descansar faz parte. Sumir não." },
  { text: "Mais uma. Só mais uma. Pronto, agora sim." },
  { text: "A barra não sabe quantos anos você tem." },
  { text: "Disciplina é fazer mesmo quando a playlist está ruim." },
  { text: "Se fosse fácil, a academia estaria lotada às 6 da manhã." },
  { text: "O espelho mente às vezes. A constância nunca." },
  { text: "Você veio, já valeu. Agora capricha." },
  { text: "Força não vem do que você consegue fazer. Vem de superar o que achava que não conseguia.", author: "Rikki Rogers" },
  { text: "O corpo alcança o que a mente acredita." },
  { text: "Leve o treino a sério e você mesmo menos a sério." },
  { text: "Pequenos ganhos, toda semana. É assim que funciona." },
  { text: "Treinar é o único lugar onde ficar cansado é sinal de que deu certo." },
  { text: "Não existe treino perfeito. Existe treino feito." }
];

/** Charadas: pergunta numa tela, resposta logo depois. */
export const RIDDLES: QandA[] = [
  { q: "O que é, o que é: cai em pé e corre deitado?", a: "A chuva." },
  { q: "O que é, o que é: quanto mais se tira, maior fica?", a: "O buraco." },
  { q: "O que é, o que é: tem dentes mas não morde?", a: "O pente." },
  { q: "O que é, o que é: tem cabeça, tem dente, tem barba, mas não é gente?", a: "O alho." },
  { q: "O que é, o que é: anda com os pés na cabeça?", a: "O piolho." },
  { q: "O que é, o que é: quanto mais seca, mais molhada fica?", a: "A toalha." },
  { q: "O que é, o que é: tem pescoço mas não tem cabeça?", a: "A garrafa." },
  { q: "O que é, o que é: passa diante do sol e não faz sombra?", a: "O vento." },
  { q: "O que é, o que é: está no meio do começo, no começo do meio e no fim do fim?", a: "A letra M." },
  { q: "O que é, o que é: quanto mais cresce, menos se vê?", a: "A escuridão." },
  { q: "O que é, o que é: tem asa mas não voa, tem bico mas não bica?", a: "O bule." },
  { q: "O que é, o que é: é seu, mas os outros usam mais do que você?", a: "O seu nome." },
  { q: "O que é, o que é: sobe quando a chuva desce?", a: "O guarda-chuva." },
  { q: "O que é, o que é: tem coroa mas não é rei, tem escamas mas não é peixe?", a: "O abacaxi." },
  { q: "O que é, o que é: tem mil olhos e não vê nada?", a: "A peneira." },
  { q: "O que é, o que é: fica cheio de boca para baixo e vazio de boca para cima?", a: "O chapéu." },
  { q: "O que é, o que é: anda sem pernas e chora sem olhos?", a: "A nuvem." },
  { q: "O que é, o que é: tem cauda, tem cabeça, mas não tem corpo?", a: "A moeda." },
  { q: "O que é, o que é: nasce grande e morre pequeno?", a: "O lápis." },
  { q: "O que é, o que é: quanto mais quente, mais fresco?", a: "O pão." },
  { q: "O que é, o que é: dá muitas voltas e não sai do lugar?", a: "O relógio." },
  { q: "O que é, o que é: tem chave mas não abre porta?", a: "O teclado." },
  { q: "O que é, o que é: pode ser quebrado sem ser tocado?", a: "Uma promessa." },
  { q: "O que a academia e a geladeira têm em comum?", a: "As duas vivem cheias em janeiro." }
];

/** Piadas leves, de família. Pergunta e resposta. */
export const JOKES: QandA[] = [
  { q: "Por que o livro de matemática ficou triste?", a: "Porque tinha muitos problemas." },
  { q: "O que o tomate foi fazer no banco?", a: "Tirar extrato." },
  { q: "Por que o jacaré tirou o filho da escola?", a: "Porque ele réptil de ano." },
  { q: "O que o pato disse para a pata?", a: "Vem quá!" },
  { q: "Qual é o cúmulo da força?", a: "Dobrar a esquina." },
  { q: "Por que a vaca foi para o espaço?", a: "Para se encontrar com o vácuo." },
  { q: "Qual é o doce preferido do átomo?", a: "Pé de molécula." },
  { q: "Por que o halter foi ao psicólogo?", a: "Estava se sentindo muito pesado." },
  { q: "O que a esteira disse pro aluno?", a: "Corre que eu te acompanho." },
  { q: "Por que o frango não foi treinar?", a: "Porque estava sem peito." },
  { q: "O que o zero disse para o oito?", a: "Que cinto bonito!" },
  { q: "Por que o elefante não pega fila no supermercado?", a: "Porque ele já tem tromba." },
  { q: "Qual é a fruta mais paciente?", a: "A espera." },
  { q: "Por que a planta não responde?", a: "Porque ela é muda." },
  { q: "Qual é o animal mais antigo do mundo?", a: "A zebra, porque ainda é em preto e branco." },
  { q: "O que o cadarço falou para o tênis?", a: "Fica tranquilo que eu te seguro." },
  { q: "Qual é o café mais perigoso do mundo?", a: "O ex-presso." },
];

/** Quiz de saúde e treino. Pergunta numa tela, resposta logo depois. */
export const QUIZ: QandA[] = [
  { q: "Quantos músculos tem o corpo humano, mais ou menos?", a: "Mais de 600." },
  { q: "Qual é o maior músculo do corpo?", a: "O glúteo máximo." },
  { q: "Quanto da massa do corpo é água, em média, num adulto?", a: "Cerca de 60%." },
  { q: "Quantos minutos de atividade moderada por semana a OMS recomenda para adultos?", a: "De 150 a 300 minutos." },
  { q: "Quantas calorias tem 1 grama de proteína?", a: "4 calorias. Carboidrato também tem 4. Gordura tem 9." },
  { q: "Qual osso é o mais longo do corpo?", a: "O fêmur, na coxa." },
  { q: "Quantas horas de sono um adulto precisa por noite?", a: "Entre 7 e 9 horas." },
  { q: "Um ovo grande tem quantos gramas de proteína, mais ou menos?", a: "Cerca de 6 gramas." },
  { q: "Quantos ossos tem o corpo de um adulto?", a: "206." },
  { q: "O que gasta mais energia em repouso: músculo ou gordura?", a: "Músculo." },
  { q: "Qual vitamina o corpo produz com a luz do sol?", a: "A vitamina D." },
  { q: "Quantas vezes o coração bate por minuto em repouso, num adulto saudável?", a: "Entre 60 e 100 vezes." },
  { q: "Agachamento trabalha só a perna?", a: "Não. Glúteo, core e lombar também entram no jogo." },
  { q: "Qual mineral da banana ajuda a função muscular?", a: "O potássio." },
  { q: "Quantas vértebras tem a coluna de um adulto?", a: "33, contando as que se fundem no sacro e no cóccix." },
  { q: "Alongar antes do treino evita lesão?", a: "Aquecer evita mais. Alongamento longo e parado fica melhor depois do treino." },
  { q: "Quantos litros de sangue tem um adulto?", a: "Cerca de 5 litros." },
  { q: "Qual é o músculo mais forte do corpo, pelo tamanho?", a: "O masseter, o músculo da mandíbula." },
  { q: "Quanto tempo leva para formar um hábito, em média?", a: "Uns dois meses, segundo um estudo da University College London." },
  { q: "Andar de bicicleta trabalha mais qual parte do corpo?", a: "Coxas, glúteos e panturrilhas." }
];

export function pickDaily<T>(list: T[], date: string, salt = 0): T | undefined {
  const day = Math.floor(new Date(`${date}T12:00:00Z`).getTime() / 86_400_000);
  return list[(day + salt) % list.length] ?? list[0];
}

function pickHourly<T>(list: T[], salt = 0): T | undefined {
  const hour = Math.floor(Date.now() / 3_600_000);
  return list[(hour + salt) % list.length] ?? list[0];
}

export type PickedQuote = { text: string; author?: string | null; answer?: string | null };

/**
 * Texto para o tema escolhido. Temas de academia, charadas, piadas e quiz trocam a cada hora
 * (o público volta várias vezes na semana); os demais trocam uma vez por dia.
 */
export function pickQuote(theme: string | null | undefined, custom: string[] | null | undefined, date: string, salt = 0): PickedQuote {
  switch (theme) {
    case "academia":
      return { text: pickHourly(GYM_RULES, salt) ?? "" };
    case "treino":
      return fromQuote(pickHourly(GYM_MOTIVATION, salt));
    case "charadas":
      return fromQandA(pickHourly(RIDDLES, salt));
    case "piadas":
      return fromQandA(pickHourly(JOKES, salt));
    case "quiz":
      return fromQandA(pickHourly(QUIZ, salt));
    case "curiosidades":
      return { text: pickDaily(CURIOSITIES, date, salt) ?? "" };
    case "saude":
      return { text: pickDaily(HEALTH_TIPS, date, salt) ?? "" };
    case "personalizado":
      if (custom?.length) {
        const lines = custom.map((line) => line.trim()).filter(Boolean);
        if (lines.length) return { text: pickDaily(lines, date, salt) ?? "" };
      }
      return fromQuote(pickDaily(MOTIVATIONAL, date, salt));
    default:
      return fromQuote(pickDaily(MOTIVATIONAL, date, salt));
  }
}

function fromQuote(quote: Quote | undefined): PickedQuote {
  return { text: quote?.text ?? "", author: quote?.author ?? null };
}

function fromQandA(item: QandA | undefined): PickedQuote {
  return { text: item?.q ?? "", answer: item?.a ?? null };
}
