/* =========================================================================
   BitDuda — data/universo-magia.js
   Universo "Mundo mágico" (original). TODOS os nomes, textos, eventos,
   carreiras e conquistas deste universo ficam neste arquivo: para criar
   outro universo, copie este arquivo, troque o id e os textos, e acrescente
   o novo <script> em index.html e em service-worker.js.

   Marcadores de texto deste universo (além dos normais do jogo):
     {escola} {escolaCurta} {rua} {esporte} {vila} {floresta} {conselho}
     {jornal} {prisaoMagica} {comuns} {mensageiro} {diretora} {seita}
     {casa}  -> nome da casa do personagem (ex.: "Casa da Maré")
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.universes = MV.data.universes || {};

MV.data.universes.magia = {
  id: 'magia',
  label: '🪄 Mundo mágico',
  desc: 'Uma escola de magia escondida do mundo comum',
  statLabel: 'Magia', statIcon: '🪄',
  // Nomes usados pelos marcadores {chave} nos textos
  n: {
    escola: 'Academia Arcana de Pedravento',
    escolaCurta: 'Pedravento',
    rua: 'Travessa das Lanternas',
    esporte: 'Ventania',
    vila: 'Vila de Musgo-Alto',
    floresta: 'Bosque das Sombras',
    conselho: 'Conselho Arcano',
    jornal: 'O Corvo Matinal',
    prisaoMagica: 'Torre de Basalto',
    comuns: 'pessoas comuns',
    mensageiro: 'corvo de papel',
    diretora: 'Diretora Selene Arvoredo',
    seita: 'Ordem do Eclipse'
  },
  // As quatro casas da escola. A flag salva é "casa_<id>".
  casas: {
    carvalho: { nome: 'Casa do Carvalho', icon: '🌳', lema: 'lealdade e paciência' },
    fogueira: { nome: 'Casa da Fogueira', icon: '🔥', lema: 'coragem e impulso' },
    mare: { nome: 'Casa da Maré', icon: '🌊', lema: 'curiosidade e invenção' },
    lua: { nome: 'Casa da Lua', icon: '🌙', lema: 'ambição e mistério' }
  },
  // Animais mágicos de companhia vendidos na Travessa
  familiares: [
    { nome: 'corvo falante', icon: '🐦‍⬛', vida: [20, 30] },
    { nome: 'gato de olhos de lua', icon: '🐈‍⬛', vida: [15, 22] },
    { nome: 'sapo cantor', icon: '🐸', vida: [10, 15] },
    { nome: 'raposa-de-brasa', icon: '🦊', vida: [14, 20] }
  ],
  // Compras na Travessa (Atividades → Magia)
  loja: [
    { id: 'vassoura', icon: '🧹', nome: 'Vassoura de corrida Faísca-7', custo: 400, flag: 'vassoura', fx: { felicidade: 6, fama: 2 } },
    { id: 'familiar', icon: '🐾', nome: 'Animal mágico de companhia', custo: 150, familiar: true, fx: { felicidade: 5 } },
    { id: 'grimorio', icon: '📕', nome: 'Grimório de feitiços raros', custo: 90, fx: { magia: 4, inteligencia: 2 } },
    { id: 'capa', icon: '🧥', nome: 'Capa de veludo encantada', custo: 250, fx: { aparencia: 4, felicidade: 2 } }
  ]
};

/* -------------------------------------------------------------------------
   Carreiras mágicas (exigem o diploma da Academia: edu 'arcano').
   ------------------------------------------------------------------------- */
MV.data.magicJobs = [
  { id: 'mg_guardiao', uni: 'magia', title: 'Guardião/Guardiã Arcano/Arcana', salary: 46000, req: { minAge: 18, edu: 'arcano', stats: { magia: 60, saude: 55 }, noRecord: true },
    levels: ['Aprendiz de guardião', 'Guardião/Guardiã Arcano/Arcana', 'Capitão/Capitã da Guarda', 'Comandante Arcano/Arcana'] },
  { id: 'mg_curandeiro', uni: 'magia', title: 'Curandeiro/Curandeira', salary: 44000, req: { minAge: 19, edu: 'arcano', stats: { inteligencia: 55, magia: 45 } },
    levels: ['Curandeiro/Curandeira residente', 'Curandeiro/Curandeira', 'Mestre/Mestra curandeiro/curandeira', 'Diretor/Diretora da Casa de Cura'] },
  { id: 'mg_alquimista', uni: 'magia', title: 'Alquimista', salary: 36000, req: { minAge: 18, edu: 'arcano', stats: { inteligencia: 50 } },
    levels: ['Aprendiz de alquimia', 'Alquimista', 'Alquimista-chefe', 'Grão-alquimista'] },
  { id: 'mg_conselho', uni: 'magia', title: 'Funcionário/Funcionária do Conselho Arcano', salary: 40000, req: { minAge: 18, edu: 'arcano' },
    levels: ['Escriturário/Escriturária arcano/arcana', 'Assessor/Assessora do Conselho', 'Chefe de Departamento Mágico', 'Conselheiro/Conselheira', 'Conselheiro Supremo/Conselheira Suprema'] },
  { id: 'mg_ventania', uni: 'magia', title: 'Jogador/Jogadora de Ventania', salary: 30000, req: { minAge: 17, maxAge: 30, edu: 'arcano', stats: { saude: 60, magia: 40 } },
    levels: ['Reserva', 'Titular', 'Capitão/Capitã do time', 'Lenda da Ventania'] },
  { id: 'mg_dragoes', uni: 'magia', title: 'Tratador/Tratadora de dragões', salary: 34000, req: { minAge: 18, edu: 'arcano', stats: { saude: 55 } },
    levels: ['Ajudante de reserva dracônica', 'Tratador/Tratadora de dragões', 'Chefe da reserva dracônica'] },
  { id: 'mg_varinhas', uni: 'magia', title: 'Artesão/Artesã de varinhas', salary: 28000, req: { minAge: 18, edu: 'arcano', stats: { magia: 50 } },
    levels: ['Aprendiz de varinheiro', 'Artesão/Artesã de varinhas', 'Mestre/Mestra varinheiro/varinheira'] },
  { id: 'mg_reporter', uni: 'magia', title: 'Repórter do Corvo Matinal', salary: 27000, req: { minAge: 18, edu: 'arcano' },
    levels: ['Repórter estagiário/estagiária', 'Repórter do Corvo Matinal', 'Colunista', 'Editor-chefe/Editora-chefe'] },
  { id: 'mg_professor', uni: 'magia', title: 'Professor/Professora da Academia', salary: 40000, req: { minAge: 25, edu: 'arcano', stats: { magia: 70, inteligencia: 60 } },
    levels: ['Professor/Professora assistente', 'Professor/Professora titular', 'Chefe de casa', 'Diretor/Diretora da Academia'] }
];

/* -------------------------------------------------------------------------
   Conquistas do universo mágico
   ------------------------------------------------------------------------- */
MV.data.magicAchievements = [
  { id: 'mg_carta', icon: '📜', name: 'A carta chegou', desc: 'Aceite o convite da escola de magia.', check: s => !!s.flags.bruxo },
  { id: 'mg_casa', icon: '🪞', name: 'O Espelho decidiu', desc: 'Seja escolhido por uma das quatro casas.', check: s => Object.keys(s.flags).some(f => f.indexOf('casa_') === 0) },
  { id: 'mg_formado', icon: '🎓', name: 'Mestre das artes', desc: 'Forme-se na escola de magia.', check: s => s.edu.degrees.indexOf('arcano') >= 0 },
  { id: 'mg_arquimago', icon: '🪄', name: 'Arquimago', desc: 'Chegue a 100 de magia.', check: s => (s.stats.magia || 0) >= 100 },
  { id: 'mg_taca', icon: '🏆', name: 'Campeão da Ventania', desc: 'Vença a final do campeonato da escola.', check: s => !!s.flags.campeaoVentania },
  { id: 'mg_trevas', icon: '🌑', name: 'Lado sombrio da magia', desc: 'Junte-se à seita das trevas.', check: s => !!s.flags.seita }
];

/* -------------------------------------------------------------------------
   Eventos do universo mágico. cond.universo restringe ao universo.
   flag 'bruxo' = aceitou a carta; flag 'academia' = está estudando lá.
   ------------------------------------------------------------------------- */
(function () {
  const M = c => Object.assign({ universo: 'magia' }, c || {});
  MV.data.events = MV.data.events || [];
  MV.data.events.push(

    // ===== 11 anos: a carta =====
    { id: 'mg_carta', min: 11, max: 11, once: true, w: 100, cond: M({ noflag: ['bruxo', 'recusouCarta'] }),
      text: ['Um {mensageiro} entrou voando pela janela da cozinha e se desdobrou na minha frente. Era uma carta com selo de cera: fui aceit{o} na {escola}!',
        'No meu aniversário de 11 anos, as velas do bolo se acenderam sozinhas e formaram letras: "Sua vaga na {escola} está reservada". Um {mensageiro} trazia os detalhes.'],
      choices: [
        { t: 'Ir para a {escolaCurta}', out: [{ text: 'Arrumei as malas e embarquei para a {escola}. Minha vida nunca mais vai ser a mesma! ✨', fx: { felicidade: 12, magia: 5, especial: 'academia' } }] },
        { t: 'Achar que é trote e jogar fora', out: [{ text: 'Rasguei a carta achando que era pegadinha dos meus primos. O {mensageiro} me olhou com cara de decepção antes de virar cinzas.', fx: { flag: 'recusouCarta', felicidade: -1 } }] },
        { t: 'Contar para todo mundo no colégio', out: [
          { w: 2, text: 'Contei para a escola inteira. Ninguém acreditou... até eu fazer a mochila do valentão flutuar. Um agente do {conselho} apagou a memória de todos e me levou direto para a {escolaCurta}.', fx: { fama: 3, felicidade: 8, karma: -2, magia: 4, especial: 'academia' } },
          { w: 1, text: 'Contei para todo mundo e virei piada da turma. No dia seguinte, um agente do {conselho} apareceu, apagou a memória geral e me matriculou na {escolaCurta}.', fx: { felicidade: 3, magia: 3, especial: 'academia' } }] }
      ] },

    { id: 'mg_segunda_chance', min: 12, max: 13, once: true, w: 100, cond: M({ flag: 'recusouCarta', noflag: 'bruxo' }),
      text: ['Uma senhora de chapéu pontudo bateu na porta: "Sou da {escola}. Ninguém recusa a gente duas vezes, mocinh{o}."'],
      choices: [
        { t: 'Aceitar desta vez', out: [{ text: 'Desta vez aceitei. Entrei na {escolaCurta} com um ano de atraso, mas cheia de vontade.', fx: { felicidade: 10, magia: 3, especial: 'academia' } }] },
        { t: 'Recusar de vez e viver como pessoa comum', out: [{ text: 'Fechei a porta. Vou viver como pessoa comum... mas às vezes as luzes piscam quando fico nervos{o}.', fx: { flag: 'vidaComum', magia: -10 } }] }
      ] },

    // ===== Seleção das casas =====
    { id: 'mg_selecao', min: 11, max: 13, once: true, w: 100, cond: M({ flag: 'academia', noflag: ['casa_carvalho', 'casa_fogueira', 'casa_mare', 'casa_lua'] }),
      text: ['No salão principal, cada novato encara o Espelho das Casas. Quando chegou minha vez, o reflexo sorriu e perguntou: "O que você mais valoriza?"'],
      choices: [
        { t: '🌳 Lealdade', out: [{ text: 'O espelho ficou verde-musgo: fui para a Casa do Carvalho! Mesa mais acolhedora do salão.', fx: { flag: 'casa_carvalho', karma: 4, felicidade: 6 } }] },
        { t: '🔥 Coragem', out: [{ text: 'O espelho pegou fogo (de mentirinha): fui para a Casa da Fogueira! A mesa inteira gritou.', fx: { flag: 'casa_fogueira', saude: 3, felicidade: 6 } }] },
        { t: '🌊 Curiosidade', out: [{ text: 'O espelho ondulou como água: fui para a Casa da Maré! Já ganhei três livros de boas-vindas.', fx: { flag: 'casa_mare', inteligencia: 4, felicidade: 6 } }] },
        { t: '🌙 Ambição', out: [{ text: 'O espelho escureceu e mostrou estrelas: fui para a Casa da Lua! Olhares misteriosos me receberam.', fx: { flag: 'casa_lua', aparencia: 3, fama: 2, felicidade: 6 } }] }
      ] },

    // ===== 12 anos: compras na Travessa =====
    { id: 'mg_travessa', min: 12, max: 12, once: true, w: 50, cond: M({ flag: 'academia' }),
      text: ['Antes do segundo ano, fui à {rua} com uma lista de material e um saquinho de moedas.'],
      choices: [
        { t: 'Comprar a vassoura de corrida Faísca-7', out: [{ text: 'Comprei a Faísca-7! Todo mundo na {escolaCurta} quer dar uma volta nela. 🧹', fx: { flag: 'vassoura', fama: 3, felicidade: 8, dinheiro: -40 } }] },
        { t: 'Comprar um animal mágico de companhia', out: [{ text: 'Saí da loja de criaturas com um companheiro novo. Nunca mais vou estudar sozinh{o}.', fx: { especial: 'familiar', felicidade: 8 } }] },
        { t: 'Economizar e comprar só os livros', out: [{ text: 'Comprei só os livros e li todos antes das aulas começarem. 📚', fx: { inteligencia: 5, magia: 2, nota: 6 } }] }
      ] },

    // ===== Aulas e vida escolar =====
    { id: 'mg_aula_alquimia', min: 11, max: 17, cd: 3, cond: M({ flag: 'academia' }),
      text: ['Aula de Alquimia com o Mestre Bartolomeu Quint: preparar um elixir de cabelo azul.', 'Na aula de Alquimia, o caldeirão do meu lado começou a borbulhar de um jeito suspeito.'],
      choices: [
        { t: 'Seguir a receita à risca', out: [
          { w: 3, b: { inteligencia: 1 }, text: 'Meu elixir ficou perfeito. O Mestre Quint deu um raro aceno de aprovação.', fx: { nota: 6, magia: 2 } },
          { w: 1, text: 'Segui a receita, mas troquei sal por pó de vaga-lume. Meu cabelo ficou fosforescente por uma semana.', fx: { aparencia: -2, felicidade: 1 } }] },
        { t: 'Improvisar um ingrediente', out: [
          { w: 1, b: { magia: 1 }, text: 'Improvisei e criei uma versão melhor do elixir! Ganhei pontos para a {casa}.', fx: { nota: 8, magia: 4, fama: 1 } },
          { w: 2, text: 'Improvisei e o caldeirão explodiu. Sobrancelhas chamuscadas e detenção.', fx: { saude: -3, nota: -4 } }] }
      ] },

    { id: 'mg_aula_encantamento', min: 11, max: 17, cd: 3, cond: M({ flag: 'academia' }),
      text: ['Aula de Encantamentos: hoje é dia de fazer uma pena levitar.', 'A Mestra Odília Ferraz pediu que cada aluno fizesse uma xícara dançar.'],
      choices: [
        { t: 'Caprichar no movimento da varinha', out: [
          { w: 2, b: { magia: 1 }, text: 'Consegui de primeira! A Mestra Odília usou meu feitiço como exemplo para a turma.', fx: { magia: 4, nota: 5, felicidade: 3 } },
          { w: 1, text: 'Caprichei tanto que a xícara voou pela janela.', fx: { magia: 1, felicidade: -1 } }] },
        { t: 'Copiar o colega do lado', out: [{ text: 'Copiei o movimento do colega e só fiz a xícara tremer. Pelo menos não quebrou.', fx: { nota: -2 } }] }
      ] },

    { id: 'mg_aula_voo', min: 11, max: 13, once: true, cond: M({ flag: 'academia' }),
      text: ['Primeira aula de voo no gramado da {escolaCurta}. O Professor Ícaro Vane disse: "Mão firme no cabo e nada de olhar para baixo."'],
      choices: [
        { t: 'Subir com confiança', out: [
          { w: 2, b: { saude: 1 }, text: 'Subi como se tivesse nascido numa vassoura! O professor anotou meu nome.', fx: { felicidade: 6, flag: 'bomDeVoo', fama: 1 } },
          { w: 1, text: 'Subi rápido demais e só parei no telhado da torre. Desci de escada.', fx: { felicidade: -2, saude: -2 } }] },
        { t: 'Ir devagar', out: [{ text: 'Fui devagar e flutuei a um palmo do chão. Seguro, mas nada glorioso.', fx: { felicidade: 1 } }] }
      ] },

    { id: 'mg_aula_criaturas', min: 12, max: 17, cd: 4, cond: M({ flag: 'academia' }),
      text: ['Aula de Criaturas Fantásticas: hoje vamos alimentar um filhote de grifo-anão.', 'O professor de Criaturas trouxe uma caixa que rosnava. "Quem quer ser o primeiro?"'],
      choices: [
        { t: 'Ser o primeiro', out: [
          { w: 2, b: { karma: 0.5 }, text: 'A criatura gostou de mim e deitou no meu colo. Virei o favorito do professor.', fx: { nota: 5, felicidade: 5 } },
          { w: 1, text: 'A criatura me deu uma bicada que vou lembrar para sempre.', fx: { saude: -4, felicidade: -2 } }] },
        { t: 'Ficar no fundo', out: [{ text: 'Fiquei no fundo da turma. Sobrevivi sem arranhões e sem pontos.', fx: {} }] }
      ] },

    { id: 'mg_aula_botanica', min: 11, max: 16, cd: 4, cond: M({ flag: 'academia' }),
      text: ['Na estufa de Botânica Arcana, uma trepadeira-mordedora escapou do vaso!'],
      choices: [
        { t: 'Lançar um feitiço de amarrar', out: [
          { w: 2, b: { magia: 1 }, text: 'Amarrei a trepadeira com um feitiço certeiro. +10 pontos para a {casa}!', fx: { magia: 3, nota: 4, fama: 1 } },
          { w: 1, text: 'Errei o feitiço e amarrei o professor. Detenção.', fx: { nota: -3, felicidade: -2 } }] },
        { t: 'Correr para fora da estufa', out: [{ text: 'Saí correndo. A trepadeira mordeu minha mochila no caminho.', fx: { felicidade: -1 } }] }
      ] },

    { id: 'mg_protecao', min: 13, max: 17, cd: 4, cond: M({ flag: 'academia' }),
      text: ['Aula de Proteção Arcana: é a minha vez de enfrentar o manequim encantado de duelo.'],
      choices: [
        { t: 'Atacar primeiro', out: [
          { w: 1, b: { magia: 1 }, text: 'Desarmei o manequim em três segundos. Aplausos da turma!', fx: { magia: 4, fama: 2, nota: 4 } },
          { w: 1, text: 'O manequim desviou e me jogou de costas no tapete.', fx: { saude: -3, felicidade: -2 } }] },
        { t: 'Defender e esperar a brecha', out: [{ w: 1, b: { inteligencia: 1 }, text: 'Defendi tudo e contra-ataquei na hora certa. Técnica de livro!', fx: { magia: 3, nota: 5 } },
          { w: 1, text: 'Fiquei tanto tempo me defendendo que o professor encerrou o duelo por tédio.', fx: { nota: 1 } }] }
      ] },

    { id: 'mg_rival', min: 12, max: 17, once: true, cond: M({ flag: 'academia' }),
      text: ['{npc}, de outra casa, vive me provocando nos corredores. Hoje derrubou meus livros na frente de todo mundo.'],
      choices: [
        { t: 'Desafiar para um duelo', out: [
          { w: 1, b: { magia: 1 }, text: 'Duelei com {npc} no pátio e venci! Agora me respeitam nos corredores.', fx: { magia: 4, fama: 3, felicidade: 6, flag: 'venceuRival' } },
          { w: 1, text: '{npc} me transformou num pato por dez minutos. A escola inteira viu.', fx: { felicidade: -6, fama: -1 } }] },
        { t: 'Ignorar', out: [{ text: 'Ignorei {npc}. Com o tempo, as provocações perderam a graça.', fx: { karma: 2 } }] },
        { t: 'Contar para a professora', out: [{ text: 'Contei para a professora. {npc} ficou de detenção, e eu ganhei fama de dedo-duro.', fx: { karma: 1, fama: -1, felicidade: -1 } }] }
      ] },

    { id: 'mg_detencao', min: 11, max: 17, cd: 5, w: 0.7, cond: M({ flag: 'academia' }),
      text: ['Peguei detenção: limpar troféus na sala da {diretora}... sem magia.', 'Detenção! Vou passar a noite catalogando poções velhas no porão.'],
      choices: [
        { t: 'Cumprir direitinho', out: [{ text: 'Cumpri a detenção sem reclamar. A {diretora} anotou meu bom comportamento.', fx: { karma: 2, nota: 1 } }] },
        { t: 'Bisbilhotar enquanto ninguém olha', out: [
          { w: 1, text: 'Bisbilhotando, achei um mapa antigo das passagens secretas da escola! 🗺️', fx: { flag: 'mapaPassagens', felicidade: 6, inteligencia: 2 } },
          { w: 1, text: 'Fui peg{o} bisbilhotando. Mais uma semana de detenção.', fx: { felicidade: -4, nota: -2 } }] }
      ] },

    { id: 'mg_passagem', min: 13, max: 17, once: true, cond: M({ flag: ['academia', 'mapaPassagens'] }),
      text: ['Com o mapa antigo, descobri uma passagem secreta que leva ao velho farol da enseada, fora dos muros da escola.'],
      choices: [
        { t: 'Usar para escapulir à noite', out: [
          { w: 2, text: 'Escapuli à noite e vi o nascer do sol do alto do farol. Lenda entre os amigos!', fx: { felicidade: 8, fama: 2, karma: -1 } },
          { w: 1, text: 'Dei de cara com o zelador no fim do túnel. Detenção e mapa confiscado.', fx: { felicidade: -5, unflag: 'mapaPassagens' } }] },
        { t: 'Guardar segredo para emergências', out: [{ text: 'Guardei o segredo. Um dia essa passagem vai salvar minha pele.', fx: { inteligencia: 1 } }] }
      ] },

    { id: 'mg_floresta', min: 13, max: 17, once: true, cond: M({ flag: 'academia' }),
      text: ['Meus amigos querem entrar no {floresta} à meia-noite para ver as luzes que dançam entre as árvores. É proibido.'],
      choices: [
        { t: 'Ir junto', out: [
          { w: 2, b: { magia: 0.5 }, text: 'Vimos as luzes dançantes de perto. Foi a coisa mais bonita que já vi.', fx: { felicidade: 8, magia: 3, karma: -1 } },
          { w: 1, text: 'Uma criatura enorme nos perseguiu até a cerca. Voltei com a capa rasgada e o coração na boca.', fx: { saude: -6, felicidade: -2 } }] },
        { t: 'Ficar no dormitório', out: [{ text: 'Fiquei no dormitório. Meus amigos voltaram cheios de histórias (e de arranhões).', fx: { felicidade: -1, karma: 1 } }] }
      ] },

    { id: 'mg_vila', min: 13, max: 17, cd: 3, cond: M({ flag: 'academia' }),
      text: ['Dia de passeio na {vila}! A turma toda desceu a colina.'],
      choices: [
        { t: 'Ir à doceria encantada', out: [{ text: 'Comi um bombom que me fez flutuar dois palmos do chão por um minuto. Melhor dia do ano.', fx: { felicidade: 6, dinheiro: -10 } }] },
        { t: 'Tomar chocolate de canela no café', out: [{ text: 'Tomei chocolate de canela fumegante e conversei por horas com {amigo.n}.', fx: { felicidade: 5, rel: [{ who: 'amigo', d: 6 }] } }] },
        { t: 'Visitar a oficina de autômatos', out: [{ text: 'Comprei um passarinho de latão que canta a previsão do tempo. Acerta metade das vezes.', fx: { felicidade: 5, dinheiro: -15 } }] }
      ] },

    { id: 'mg_secao_restrita', min: 14, max: 17, once: true, cond: M({ flag: 'academia' }),
      text: ['A seção restrita da biblioteca ficou destrancada por engano. Lá dentro, um livro sussurra meu nome.'],
      choices: [
        { t: 'Ler o livro', out: [
          { w: 1, b: { inteligencia: 1 }, text: 'Aprendi um feitiço antiquíssimo que nem os professores conhecem.', fx: { magia: 8, inteligencia: 3, flag: 'feiticoAntigo' } },
          { w: 1, text: 'O livro tentou me puxar para dentro das páginas. Escapei, mas tive pesadelos por meses.', fx: { felicidade: -6, saude: -2 } }] },
        { t: 'Avisar a bibliotecária', out: [{ text: 'Avisei a bibliotecária. Ganhei pontos para a {casa} por honestidade.', fx: { karma: 3, nota: 3 } }] }
      ] },

    { id: 'mg_monitor', min: 15, max: 16, once: true, cond: M({ flag: 'academia', stat: { karma: [55, 100] } }),
      text: ['Recebi um broche dourado: fui escolhid{o} para a monitoria da {casa}!'],
      fx: { fama: 2, felicidade: 6, flag: 'monitor' } },

    // ===== 15 anos: o time =====
    { id: 'mg_time', min: 15, max: 15, once: true, w: 50, cond: M({ flag: 'academia' }),
      text: ['Abriram os testes para o time de {esporte} da {casa}. O capitão me encarou: "E aí, vai tentar?"'],
      choices: [
        { t: 'Tentar entrar no time', out: [
          { w: 2, b: { saude: 1, magia: 0.5 }, text: 'Entrei para o time de {esporte}! Ganhei uniforme e uma vaga de titular. 🧹', fx: { flag: 'timeVentania', magia: 4, fama: 3, felicidade: 8 } },
          { w: 1, text: 'No teste, levei uma esfera em cheio na cabeça e acordei na enfermaria.', fx: { saude: -8, magia: 2, felicidade: -3 } }] },
        { t: 'Focar só nos estudos', out: [{ text: 'Recusei. Vou focar nas provas dos Círculos. Minhas notas agradecem.', fx: { nota: 10, inteligencia: 3 } }] },
        { t: 'Virar comentarista dos jogos', out: [{ text: 'Virei a voz oficial da {esporte}! Minhas narrações fazem a arquibancada rir e chorar. 🎙️', fx: { fama: 5, felicidade: 6, flag: 'comentarista' } }] }
      ] },

    { id: 'mg_final', min: 15, max: 17, cd: 1, w: 3, cond: M({ flag: ['academia', 'timeVentania'], noflag: 'campeaoVentania' }),
      text: ['Final do campeonato de {esporte}! O placar está empatado e a última esfera brilhante está bem na minha frente.'],
      choices: [
        { t: 'Mergulhar em alta velocidade', out: [
          { w: 1, b: { saude: 1, magia: 0.5 }, text: 'Mergulhei, peguei a esfera e marquei o ponto da vitória! A {casa} é campeã! 🏆', fx: { flag: 'campeaoVentania', fama: 6, felicidade: 15 } },
          { w: 1, text: 'Mergulhei rápido demais e beijei o gramado. Perdemos a final.', fx: { saude: -6, felicidade: -6 } }] },
        { t: 'Passar para o capitão', out: [
          { w: 1, text: 'Passei para o capitão, que marcou! Campeões, e o capitão me agradeceu no discurso. 🏆', fx: { flag: 'campeaoVentania', fama: 3, felicidade: 12, karma: 2 } },
          { w: 1, text: 'O capitão deixou a esfera escapar. Fim de temporada.', fx: { felicidade: -4 } }] }
      ] },

    { id: 'mg_comentarista', min: 16, max: 17, once: true, cond: M({ flag: ['academia', 'comentarista'] }),
      text: ['Um olheiro do {jornal} ouviu minhas narrações e me ofereceu uma coluna sobre {esporte}.'],
      choices: [
        { t: 'Aceitar', out: [{ text: 'Publiquei minha primeira coluna no {jornal}. Fama crescendo! 📰', fx: { fama: 5, dinheiro: 80, felicidade: 5 } }] },
        { t: 'Recusar e focar nas provas', out: [{ text: 'Recusei por enquanto. Primeiro, o diploma.', fx: { nota: 4 } }] }
      ] },

    // ===== 16 anos: baile =====
    { id: 'mg_baile', min: 15, max: 17, once: true, cond: M({ flag: 'academia' }),
      text: ['Vai ter o Baile do Solstício no salão principal, com neve encantada caindo do teto. {crush} está sozinh{o} no corredor.'],
      choices: [
        { t: 'Convidar {crush}', out: [
          { w: 1, b: { aparencia: 1 }, text: '{crush} aceitou! Dançamos a noite inteira e terminamos de mãos dadas. 💃', fx: { felicidade: 10, novoParceiro: true } },
          { w: 1, text: '{crush} já tinha par. Fui com meus amigos e me diverti mesmo assim.', fx: { felicidade: 2 } }] },
        { t: 'Ir com a turma de amigos', out: [{ text: 'Fui com a turma e dançamos em grupo a noite toda.', fx: { felicidade: 6 } }] },
        { t: 'Ficar estudando', out: [{ text: 'Fiquei estudando na torre enquanto a música subia as escadas.', fx: { nota: 3, felicidade: -3 } }] }
      ] },

    // ===== Provas =====
    { id: 'mg_circulos', min: 15, max: 15, once: true, w: 30, cond: M({ flag: 'academia' }),
      text: ['Chegaram as Provas dos Círculos, que decidem quais matérias vou poder seguir.'],
      choices: [
        { t: 'Virar noites estudando', out: [
          { w: 3, b: { inteligencia: 1 }, text: 'Passei em quase todos os Círculos com louvor! 📜', fx: { nota: 10, inteligencia: 3, saude: -2 } },
          { w: 1, text: 'Estudei tanto que dormi no meio da prova prática.', fx: { nota: -4 } }] },
        { t: 'Confiar no talento', out: [
          { w: 1, b: { magia: 1 }, text: 'Fui no talento e passei raspando nas teóricas, mas arrasei nas práticas.', fx: { nota: 2, magia: 3 } },
          { w: 1, text: 'O talento não bastou. Reprovei em três Círculos.', fx: { nota: -8, felicidade: -5 } }] }
      ] },

    { id: 'mg_ultimo_ano', min: 17, max: 17, once: true, cond: M({ flag: 'academia' }),
      text: ['Último ano na {escolaCurta}. A {diretora} pediu que cada formando escolhesse um caminho para o futuro.'],
      choices: [
        { t: 'Proteger o mundo mágico', out: [{ text: 'Me inscrevi na preparação para a Guarda Arcana.', fx: { magia: 3, flag: 'querGuarda' } }] },
        { t: 'Curar e pesquisar', out: [{ text: 'Escolhi seguir pela cura e pela alquimia.', fx: { inteligencia: 3 } }] },
        { t: 'Viver no mundo comum', out: [{ text: 'Decidi voltar para o mundo comum depois da formatura, levando a magia em segredo.', fx: { felicidade: 2 } }] }
      ] },

    // ===== Vida adulta no mundo mágico =====
    { id: 'mg_dragao', min: 18, max: 60, cd: 10, w: 0.6, cond: M({ flag: 'bruxo' }),
      text: ['Um dragão fugiu de uma reserva e pousou no telhado do prédio vizinho. Os {comuns} acham que é um balão gigante.'],
      choices: [
        { t: 'Acalmar o dragão', out: [
          { w: 1, b: { magia: 1 }, text: 'Acalmei o dragão com um feitiço de sono. Saí no {jornal} como herói local! 🐉', fx: { fama: 5, magia: 3, karma: 3 } },
          { w: 1, text: 'O dragão espirrou fogo na minha direção. Fiquei sem sobrancelhas por um mês.', fx: { saude: -7, aparencia: -3 } }] },
        { t: 'Chamar o {conselho}', out: [{ text: 'Chamei o {conselho}, que resolveu tudo e apagou a memória dos vizinhos.', fx: { karma: 1 } }] }
      ] },

    { id: 'mg_seita', min: 18, max: 55, once: true, w: 0.7, cond: M({ flag: 'bruxo' }),
      text: ['Um sujeito de capa cinzenta me abordou num beco: "A {seita} precisa de talentos como o seu. Poder sem limites..."'],
      choices: [
        { t: 'Recusar e denunciar', out: [
          { w: 1, text: 'Denunciei o recrutador ao {conselho}. Ganhei uma medalha de honra.', fx: { karma: 6, fama: 3 } },
          { w: 1, text: 'Denunciei, mas ele sumiu numa nuvem de fumaça antes de chegarem.', fx: { karma: 3 } }] },
        { t: 'Ouvir a proposta', out: [{ text: 'Ouvi a proposta... e entrei para a {seita}. Agora tenho poder e segredos demais. 🌑', fx: { flag: 'seita', magia: 10, karma: -15, dinheiro: 500 } }] },
        { t: 'Fingir aceitar e espionar', out: [
          { w: 1, b: { inteligencia: 1 }, text: 'Me infiltrei na {seita} e entreguei todos ao {conselho}. Virei lenda!', fx: { fama: 10, karma: 8, magia: 4 } },
          { w: 1, text: 'Descobriram que eu estava espionando. Escapei por pouco, ferid{o}.', fx: { saude: -12, felicidade: -5 } }] }
      ] },

    { id: 'mg_seita_missao', min: 19, max: 70, cd: 4, cond: M({ flag: 'seita' }),
      text: ['A {seita} me mandou roubar um artefato do cofre do {conselho}.'],
      choices: [
        { t: 'Cumprir a missão', out: [
          { w: 1, b: { magia: 1 }, text: 'Roubei o artefato sem deixar rastros. A {seita} me pagou muito bem.', fx: { dinheiro: 2000, karma: -6, magia: 2 } },
          { w: 1, text: 'Fui peg{o} pelos guardiões e levad{o} para a {prisaoMagica}. ⛓️', fx: { prisao: [3, 8], karma: -4 } }] },
        { t: 'Abandonar a seita', out: [
          { w: 1, text: 'Fugi da {seita} e mudei de cidade. Ainda olho por cima do ombro.', fx: { unflag: 'seita', karma: 5, especial: 'mudarCidade' } },
          { w: 1, text: 'Tentei sair da {seita} e fui amaldiçoad{o}. Fiquei muito doente.', fx: { unflag: 'seita', doenca: 'aleatoria', saude: -10 } }] }
      ] },

    { id: 'mg_comum_viu', min: 18, max: 80, cd: 8, w: 0.6, cond: M({ flag: 'bruxo' }),
      text: ['Meu vizinho, uma das {comuns}, me viu fazendo a louça se lavar sozinha pela janela.'],
      choices: [
        { t: 'Apagar a memória dele', out: [{ text: 'Apaguei a memória do vizinho. Ele acha que sonhou com pratos voadores.', fx: { magia: 1, karma: -1 } }] },
        { t: 'Dizer que é mágica de palco', out: [{ text: 'Disse que treino truques de mágica. Agora ele quer que eu anime o aniversário do filho.', fx: { felicidade: 3 } }] },
        { t: 'Contar a verdade', out: [
          { w: 1, text: 'Contei a verdade. O {conselho} me deu uma multa pesada por quebrar o sigilo.', fx: { dinheiro: -800, felicidade: -3 } },
          { w: 1, text: 'Contei a verdade e ele ficou maravilhado. Prometeu guardar segredo (e guardou).', fx: { felicidade: 5, karma: 1 } }] }
      ] },

    { id: 'mg_varinha', min: 18, max: 85, cd: 12, w: 0.5, cond: M({ flag: 'bruxo' }),
      text: ['Minha varinha rachou ao meio depois de anos de uso.'],
      choices: [
        { t: 'Comprar uma nova de qualidade', out: [{ text: 'Comprei uma varinha de pereira com núcleo de seiva de árvore-estrela. Funciona melhor que a antiga!', fx: { dinheiro: -300, magia: 3 } }] },
        { t: 'Remendar com fita', out: [{ text: 'Remendei com fita. Agora meus feitiços saem com faíscas aleatórias.', fx: { magia: -3, felicidade: -2 } }] }
      ] },

    { id: 'mg_reencontro', min: 25, max: 70, once: true, cond: M({ flag: 'bruxo' }),
      text: ['Chegou um convite flutuante: reencontro da minha turma da {escolaCurta}!'],
      choices: [
        { t: 'Ir ao reencontro', out: [{ text: 'Reencontrei a turma no salão principal. Rimos das detenções e das explosões na aula de Alquimia.', fx: { felicidade: 8, novoAmigo: 'npc' } }] },
        { t: 'Não ir', out: [{ text: 'Não fui. Vi as fotos que se mexiam no {jornal}.', fx: { felicidade: -1 } }] }
      ] },

    { id: 'mg_entrevista', min: 20, max: 80, cd: 6, cond: M({ flag: 'bruxo', fama: 30 }),
      text: ['O {jornal} quer uma entrevista exclusiva comigo.'],
      choices: [
        { t: 'Dar a entrevista', out: [
          { w: 2, text: 'A entrevista foi capa do {jornal}! Todo mundo mágico está falando de mim.', fx: { fama: 5, felicidade: 5 } },
          { w: 1, text: 'Distorceram tudo que eu disse. Manchete escandalosa e falsa.', fx: { fama: 2, felicidade: -5 } }] },
        { t: 'Recusar', out: [{ text: 'Recusei. Prefiro manter a privacidade.', fx: {} }] }
      ] },

    { id: 'mg_filho_magico', min: 30, max: 75, once: true, cond: M({ flag: 'bruxo', filhoEscola: true }),
      text: ['Coisas estranhas começaram a acontecer perto de {filho}: brinquedos que flutuam, luzes que piscam...'],
      choices: [
        { t: 'Ensinar magia em casa', out: [{ text: 'Comecei a ensinar os primeiros truques a {filho.n}. Que orgulho!', fx: { felicidade: 8, rel: [{ who: 'filho', d: 10 }] } }] },
        { t: 'Esperar a carta da escola', out: [{ text: 'Decidi esperar a carta da {escolaCurta}. Cada coisa a seu tempo.', fx: { felicidade: 3 } }] }
      ] },

    { id: 'mg_lecionar', min: 40, max: 80, once: true, cond: M({ flag: 'bruxo', stat: { magia: [75, 100] } }),
      text: ['A {diretora} me mandou um {mensageiro}: "Gostaríamos que você desse uma palestra aos alunos da {escolaCurta}."'],
      choices: [
        { t: 'Aceitar', out: [{ text: 'Dei a palestra no salão principal. Os alunos me olharam como eu olhava os grandes magos.', fx: { fama: 4, felicidade: 8, karma: 2 } }] },
        { t: 'Recusar', out: [{ text: 'Recusei educadamente. Falar em público me dá mais medo que dragão.', fx: {} }] }
      ] },

    { id: 'mg_retrato', min: 70, max: 120, once: true, cond: M({ flag: 'bruxo', fama: 40 }),
      text: ['A {escola} pediu para pintar meu retrato para a galeria dos ex-alunos ilustres. Os retratos de lá se mexem e conversam!'],
      fx: { felicidade: 10, fama: 3 } },

    // ===== Quem recusou a magia =====
    { id: 'mg_vida_comum', min: 20, max: 70, cd: 10, w: 0.5, cond: M({ flag: 'vidaComum' }),
      text: ['Às vezes, quando fico com raiva, as lâmpadas da casa explodem. Será que fiz bem em recusar aquela carta?', 'Vi um {mensageiro} passar voando pela janela do escritório. Ninguém mais percebeu.'],
      fx: { felicidade: -2, magia: 1 } }
  );

  // Carreiras e conquistas entram nas listas principais do jogo
  if (MV.data.jobs) MV.data.jobs.push.apply(MV.data.jobs, MV.data.magicJobs);
  if (MV.data.achievements) MV.data.achievements.push.apply(MV.data.achievements, MV.data.magicAchievements);
})();
