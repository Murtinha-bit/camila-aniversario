/*
  Todo o conteúdo do site mora aqui. Edite à vontade: o código lê deste arquivo.

  Pessoas 1 a 22: cada uma tem
    nome      como vai aparecer, grande
    relacao   só pra você se organizar: não aparece no site (opcional)
    mensagem  o recado, de uma frase a um parágrafo
    fotos     opcional. Deixe [] e a foto é achada pelo nome do arquivo em src/fotos/
              (Bianca.jpeg, Bianca 2.jpeg...). Só preencha para usar outro arquivo.
    foco      opcional. Onde ficam os rostos na foto, para o recorte não cortar ninguém:
              '50% 50%' é o centro; o segundo número é a altura (0% topo, 100% base).
    layout    opcional. Força o layout do capítulo: 'retrato', 'apoiada', 'paisagem',
              'duas' ou 'recado'. Sem ele, o layout é escolhido pela foto e pelo recado.

  A ordem da lista é a ordem no site. Pode reordenar quando quiser.
*/

export const aniversariante = {
  nome: 'Camila',
  apelido: 'mosquito',
  idade: 23,
}

export const abertura = {
  frase: 'Hoje a mulher mais canalha do mundo faz 23 anos.',
  dicaComMouse: 'Tem uma raquete na sua mão.',
  dicaComToque: 'Encosta no mosquito.',
  rolar: 'Role pra baixo',
  // O que aparece cada vez que ela acerta o mosquito com a raquete
  falasDoMosquito: [
    'Deixa o corpo balancar, balancar, balancar',
    'Seu bosta, seu lixo, seu merda',
    'Quero que o TCC EXPLODA',
    'Tá bom, painho. tem mais frase não, rola essa bosta logo',
  ],
}

export const pessoas = [
  { nome: 'Bianca', relacao: 'amiga da faculdade', mensagem: 'Camilete piriguete, espero que o zayn te sorteie. Te amo pra caralho irmã', fotos: [], foco: '50% 45%' },
  { nome: 'Harumi', relacao: 'amiga da faculdade', mensagem: 'Camilette, minha gêmea mais mais! Juntas desde o nascimento e pra sempre, te amooo ', fotos: [], foco: '50% 35%' },
  { nome: 'Rafa', relacao: 'amigo de infância', mensagem: 'Te buscaria em todas as vidas na certeza de que seria imensamente feliz!', fotos: [], foco: '50% 50%' },
  { nome: 'Carla', relacao: 'amigo de infância', mensagem: 'O rapper favorito do seu rapper favorito, pra pessoa que mais me faz rir no planeta, te amo!', fotos: [], foco: '50% 45%' },
  { nome: 'Iza', relacao: 'amigo de infância', mensagem: 'minha alma se ilumina com a sua, porque você é luz!', fotos: [], foco: '50% 68%' },
  { nome: 'Pedro Guimarães', mensagem: 'Feliz aniversário Camilota!!!! Tudo sempre de bom e do melhor com toda a felicidade e alegria do mundo! Minha casca de bala que sobreviveu o If(erno) e todos as personalidades marcantes que saíram de lá. Você é supimpa! Saudades demais e sempre estarei aqui para o que precisar!', fotos: [] },
  { nome: 'Ana', mensagem: 'Quando vc tem uma irmã gêmea que faz aniversário 3 meses antes do seu aniversário. te amo bbzete lindete <3', fotos: [] },
  { nome: 'Carol', mensagem: 'O que falar de você minha filha? Poderia descrever tudo que representa ser sua mãe , o que aprendi criando você , o que vi através do seu crescimento e o quanto você iluminou nossa família ….. porém, prefiro simplificar e dizer que você Camila é uma das pessoas mais legais dessa vida! Te ver adulta e admirar o ser humano que você é me deixa feliz e honrada em fazer parte da sua vida! Te amo filha….. te amo muito muito! Continue sendo feliz e autêntica como é!', fotos: [] },
  { nome: 'Fagner ', relacao: '', mensagem: 'Querida filha, você foi uma das coisas mais sonhadas que tivemos na vida. Te amamos desde o 1° momento que a vimos e continuamos amamos até hoje. Um feliz aniversário nos seus 23 anos de vida. Que Deus te abençoe e continue guiando o seu caminho.', fotos: [] },
  { nome: 'Pedro Mesquita', mensagem: 'Fala minha irmã querida tudo de bom pra você, eu te amo demais sua linda um forte e sincero de Pedro Mesquita 🫶🏻🫶🏻', fotos: [] },
  { nome: 'Laura Maia', mensagem: 'felizzz aniversário pra ++, a mais diva e engraçada que conheço! adoro sua amizade, amo o carinho que cê tem com a minha família (especialmente com a Alana) e ã-mo como é só vc abrir a boca que os cara aqui já começa a rir. te desejo todas as coisas boas dessa vidaaa! beijosss 💋 🤍🫶🏼✨', fotos: [] },
  { nome: 'Lara', mensagem: 'felizzz aniversário pra ++, a mais diva e engraçada que conheço! adoro sua amizade, amo o carinho que cê tem com a minha família (especialmente com a Alana) e ã-mo como é só vc abrir a boca que os cara aqui já começa a rir. te desejo todas as coisas boas dessa vidaaa! beijosss 💋 🤍🫶🏼✨', fotos: [] },
  { nome: 'Laura Leandra', mensagem: 'Amiga, você entrou de uma forma tão despretensiosa em minha vida, que você não tem noção do quanto foi alguém de apoio em um momento tão difícil pra mim, enquanto pessoas que acreditei estarem comigo me deram as costas. Depois desse momento, eu comecei a te admirar e tive o privilégio de conhecer seu coração que é tão bom e entender o quão admirável ele é. A forma que você leva a vida de um jeito tão especial e alegre marcou minha visão de mundo. Eu torço muito pra que todos os dias você receba 1000x mais luz e felicidade, que os seus planos sejam alcançados e que você possa sempre contar com a esperança e o amor como seus alicerces.  Amo você!!! Sou grata por nosso caminho ter se cruzado e hoje em dia poder te chamar de amiga. Felicidades hoje e acima de tudo, sempre. Um beijo enorme com mtooo carinho!!!! 💖💖💖', fotos: [] },
  { nome: 'Igor', mensagem: 'QUEEN, apenas! É incrível como você consegue levar felicidade por onde passa! Sempre divertida, espontânea e com um jeito só seu de ser. Foi incrível ter me aproximado de você e te conhecer melhor. Te desejo todo o sucesso do mundo, muita felicidade, amor, dinheiro e muita paz. (até porque, trabalhando como UX, cê vai precisar bastante!!!) Continue sendo essa pessoa maravilhosa que você é! Feliz dia! ❤️', fotos: [] },
  { nome: 'Larissa', mensagem: 'Feliz aniversário Camis!!!! É um prazer enorme poder fazer parte de um pedacinho da sua vida e compartilhar momentos com você. Saiba que seu único defeito se chama Gabriel Murta, te adoro e te espero nos próximos comida de boteco que pudermos falar mal até dos copos do lugar 🫶🏻', fotos: [] },
  { nome: 'Gabriela Dias', mensagem: 'Cams, você é uma das pessoas mais engraçadas e espontâneas que eu conheço, e isso é só uma das tantas coisas que admiro em você! admiro muito a pessoa que você é, a forma como encara a vida e essa capacidade tão bonita de levar alegria para quem está por perto de você. desejo que nunca perca essa essência e sua luz. que a vida seja sempre generosa com você, que nunca faltem motivos para sorrir e que você receba de volta todo o carinho e as coisas boas que transmite. adoro ter compartilhado momentos com você e torço muito pela sua felicidade e pelas suas conquistas, diva master. 🩷', fotos: [] },
  { nome: 'Sara', mensagem: 'My shayla, camiii, parabénsss!! Não só pelo aniversário, mas também:  por ser essa queen maravilhosa que sempre faz todo mundo ser a melhor versão de si mesmo na sua companhia; Por ser essa designer talentosa, profissional competente e dedicada, empreendediva da ballera, que tenho muito orgulho e que merece todo o sucesso do mundo; Por ser essa amiga perfeita, engraçada e que sempre dá os melhores conselhos de todos; E, não menos importante, por ser a melhor carona de todas da história do meu carrinho ford ka branco!!! é, sem dúvida, uma das minhas maiores saudades da uemg, te ter nas minhas voltas pra casa mudou minha vida de um jeito incrível, e me deu lembranças que nunca vou esquecer! Morro de saudades suas todos os dias! mas não quero que a formatura nos separe desse jeito! Temos que marcar um dia de se ver, mesmo se for só uma caroninha de volta do rolê ou do trabalho hehe! Tenho muitas fofoquinhas pra te atualizar!!!  Bjos, te amo muitoooooooo Da sua carromami favorita, Sara 💋💅🏼', fotos: [] },
  { nome: 'Raissa', mensagem: 'Feliz aniversário Cams! Minha diva suprema do design, que vc continue servindo conceito talento e muito cunt. Te admiro muito e aproveite seu dia!', fotos: [] },
  { nome: 'Felipe', mensagem: 'Feliz aniversário Camillota, se você fosse sorteada nos jogos vorazes eu mandava o murta de peruca no seu lugar 😘', fotos: [] },
  { nome: 'Fabricio', mensagem: 'Feliz niver Camillaa 💅🏼💅🏼💅🏼💅🏼😚😚💥💥🔥🔥 Que nunca nos falte cores e criatividade 🏳️‍🌈🪴❤️❤️😖😖🗣️🗣️💅🏼💅🏼🫦🫦👄  VC é fodona viado, amo-te. 🗣️🫦🕊️🙅🏼💃🏼🪷🌷🌹🩷💜💙🐯🐌🍑', fotos: [] },
  { nome: 'Marcos', mensagem: 'Fala, rato! Parabéns pra você, muitas felicidades, saúde, realizações e todas as coisas boas do mundo, que você merece muito. Sinto muita falta de você e de suas brincadeiras no meu dia a dia! Tmj sempre, Ratatouille! 🐭', fotos: [] },
  { nome: 'Dalleska', mensagem: 'Divaaa, que seu ciclo sempre se renove com boas energias, prosperidade e bons momentos 🤍 Você é foda e muito amada. O destino é meio doido, mas tenho saudades de ti. Beijo beijo', fotos: [] },
  
]

/*
  A pessoa 23: o final.
    nome        aparece grande, embaixo do mosaico de fotos
    fotos       as fotos são achadas pelo nome: Murtinha.jpeg, Murtinha 2.jpeg, Murtinha 3.jpeg...
                As 4 primeiras vão para o mosaico; as outras aparecem no meio da carta.
    carta       o texto longo. Separe os parágrafos com uma linha em branco.
                Enquanto estiver vazia, o `npm run dev` mostra uma carta de teste; no site, a carta não aparece.
    fraseFinal  a última tela. O mosquito vira o pingo do primeiro "i" dela.
*/
export const namorado = {
  nome: 'Seu amor, o cria mais cria do Vera Cruz',
  fotos: [],
  carta: `Meu amor, eu nunca sei oque escrever para você, primeiro que eu sou burro e mal sei portugues, segundo eu acho tão dificil colocar em palavras oque eu sinto por você, como eu gosto de estar do seu lado e como eu penso em você todas as horas do dia. e eu tenho certeza que eu não estou sozinho nesse sentimento,todo mundo que separou um tempo para te escrever uma mensagem aqui sente a mesma coisa. eu te amo, você é unica e especial`,
  fraseFinal: 'Feliz Aniversario, para a pessoa mais incrivel que tem por ai (tirando eu obviamente, calma la pai).',
}

/*
  A surpresa: depois da frase final, ainda dá para descer mais uma tela (e o contador vira 24 / 23).
    frase   aparece primeiro
    nome    cai de cima, letra por letra
    video   o arquivo do vídeo, dentro de src/videos/ (de preferência .mp4).
            Sem o arquivo, a tela aparece só com a frase e o nome.
*/
export const surpresa = {
  frase: 'Ahhh, pensou que eu era o último? Infelizmente tem uma pessoa que te ama mais…',
  nome: 'Gosuen',
  video: 'Gosuen.mp4',
}
