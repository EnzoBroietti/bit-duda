/* =========================================================================
   BitDuda — systems/magic.js
   Motor dos universos alternativos (hoje: o mundo mágico). Os nomes e
   textos vêm de MV.data.universes[...] (js/data/universo-magia.js); aqui
   ficam só as regras: entrada na escola, casas, atributo Magia, animais
   mágicos e as atividades mágicas.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const M = MV.sys.magic = {};
  const U = () => MV.ui;
  const o = () => (MV.state.char.g === 'F' ? 'a' : 'o');

  /** Dados do universo da vida atual (null no mundo real). */
  M.uni = s => { s = s || MV.state; return (s && MV.data.universes && MV.data.universes[s.universe]) || null; };
  M.on = s => !!M.uni(s);
  M.n = key => { const u = M.uni(); return u ? u.n[key] : ''; };

  /** Casa do personagem (ou null). */
  M.house = function (s) {
    s = s || MV.state;
    const u = M.uni(s);
    if (!u) return null;
    for (const k in u.casas) if (s.flags['casa_' + k]) return u.casas[k];
    return null;
  };

  /** Marcadores de texto do universo: {escola}, {casa}, {rua}... */
  M.token = function (key) {
    const u = M.uni();
    if (!u) return null;
    if (key === 'casa') { const h = M.house(); return h ? h.nome : 'minha casa'; }
    return u.n[key] != null ? u.n[key] : null;
  };

  /** Lista de universos para a tela de criação. */
  M.list = () => [{ id: 'real', label: '🌍 Mundo real' }].concat(Object.keys(MV.data.universes || {}).map(k => MV.data.universes[k]));

  M.addFamiliar = function () {
    const f = R.pick(M.uni().familiares);
    const p = E.makePerson('pet', {
      first: R.pick(MV.data.petNames), last: '', g: R.chance(0.5) ? 'M' : 'F', age: R.int(0, 2),
      species: f.nome, icon: f.icon, lifespan: R.int(f.vida[0], f.vida[1]), relation: R.int(70, 95)
    });
    MV.state.people.push(p);
    return p;
  };

  /** Entra na escola de magia (substitui a escola comum até os 17 anos). */
  M.enroll = function (year) {
    const s = MV.state;
    s.flags.bruxo = true;
    s.flags.academia = true;
    delete s.flags.recusouCarta;
    const e = s.edu;
    e.stage = 'academia';
    e.year = year || 1;
    e.school = M.n('escola');
    e.perf = E.clamp(e.perf || 60, 40, 90);
    if (s.stats.magia == null) s.stats.magia = R.int(25, 60);
  };

  // Efeitos especiais usados pelos eventos do universo
  E.specials.academia = (ctx, fx, chips) => { M.enroll(MV.state.char.age >= 12 ? 2 : 1); if (chips) chips.push({ t: '🪄 ' + M.n('escolaCurta'), c: 'good' }); };
  E.specials.familiar = (ctx, fx, chips) => {
    const p = M.addFamiliar();
    if (ctx) ctx.novo = p;
    if (chips) chips.push({ t: p.species ? '🐾 ' + p.first + ' (' + p.species + ')' : '🐾 Novo companheiro', c: 'good' });
  };

  /** Formatura: chamada pela educação quando termina o 7º ano. */
  M.graduate = function () {
    const s = MV.state;
    delete s.flags.academia;
    E.addStat('magia', 5);
  };

  M.yearly = function (s) {
    if (!M.on(s) || s.crime.prison) return;
    if (s.flags.academia) E.addStat('magia', R.int(1, 4));
    else if (s.flags.bruxo && R.chance(0.3)) E.addStat('magia', R.int(-1, 1));
  };

  /* ---------------------------------------------------------------------
     Atividades mágicas (aparecem em Atividades → Magia)
     --------------------------------------------------------------------- */
  const ACTS = [
    { id: 'treinar', icon: '✨', label: 'Praticar feitiços', sub: 'Aumenta a magia' },
    { id: 'elixir', icon: '⚗️', label: 'Preparar um elixir', sub: 'Pode dar muito certo... ou explodir' },
    { id: 'duelo', icon: '⚔️', label: 'Duelar com alguém', sub: 'Magia e fama, se vencer' },
    { id: 'loja', icon: '🏮', label: 'Compras na {rua}', sub: 'Vassoura, animal mágico, grimórios' },
    { id: 'comuns', icon: '🙈', label: 'Fazer magia na frente de {comuns}', sub: 'Divertido, mas proibido pelo {conselho}' }
  ];
  const key = id => 'mg:' + id;

  M.renderActivities = function () {
    const s = MV.state;
    const u = U();
    if (!M.on(s) || !s.flags.bruxo || s.char.age < 11) return '';
    let h = u.section('Magia 🪄');
    ACTS.forEach(a => {
      const lock = s.yearActions[key(a.id)] ? 'Você já fez isso este ano.' : null;
      h += u.row({ icon: a.icon, title: E.fmt(a.label), sub: E.fmt(a.sub), act: a.id === 'loja' ? 'mgShop' : 'mgDo', arg: a.id, lock });
    });
    return h;
  };

  M.act = function (id) {
    const s = MV.state;
    if (s.yearActions[key(id)]) { U().toast('Você já fez isso este ano.'); return; }
    const mark = () => { s.yearActions[key(id)] = true; };
    const st = (k, d) => { E.addStat(k, d); return E.chipStat(k, d); };
    const fin = (t, chips, tone, title) => { mark(); E.log(t, tone); E.afterAction(); U().result(t, chips, tone, title || 'Magia'); };
    const mg = s.stats.magia || 0;
    switch (id) {
      case 'treinar':
        fin(R.pick(['Pratiquei feitiços todos os dias no quintal.', 'Treinei encantamentos até a varinha esquentar.', 'Passei o ano aperfeiçoando feitiços de transformação.']),
          [st('magia', R.int(3, 6)), st('felicidade', 1)], 'good');
        break;
      case 'elixir': {
        const r = R.next();
        if (r < 0.35 + mg / 300) {
          const k = R.pick(['saude', 'aparencia', 'felicidade']);
          fin(k === 'saude' ? 'Preparei um elixir revigorante. Me sinto com dez anos a menos!' : k === 'aparencia' ? 'Meu elixir de beleza deixou minha pele brilhando (no bom sentido).' : 'Fiz um elixir de bom humor e passei o mês rindo à toa.',
            [st(k, R.int(4, 8)), st('magia', 1)], 'good', 'Elixir');
        } else if (r < 0.75) fin('O elixir ficou com gosto de meia velha e não fez nada.', [st('magia', 1)], 'neutral', 'Elixir');
        else fin('O caldeirão explodiu! Fiquei verde por uma semana.', [st('saude', -R.int(3, 6)), st('aparencia', -R.int(2, 5))], 'bad', 'Elixir');
        break;
      }
      case 'duelo': {
        const foe = E.makeName();
        if (R.chance(E.clamp(0.3 + (mg - 50) / 100, 0.1, 0.85))) {
          s.fame = E.clamp(s.fame + 2, 0, 100);
          fin('Desafiei ' + foe.first + ' para um duelo e venci com um feitiço de desarme perfeito! ⚔️', [st('magia', R.int(2, 4)), { t: '+2 Fama', c: 'good' }, st('felicidade', 4)], 'good', 'Duelo');
        } else fin(foe.first + ' me venceu no duelo e me deixou pendurad' + o() + ' de cabeça para baixo por uma hora.', [st('saude', -R.int(2, 5)), st('felicidade', -4)], 'bad', 'Duelo');
        break;
      }
      case 'comuns': {
        E.addStat('karma', -1);
        if (R.chance(0.35)) {
          if (s.char.age >= 18 && R.chance(0.3)) {
            mark();
            MV.sys.crime.imprison(R.int(1, 2), 'uso proibido de magia');
            E.afterAction();
            U().result('O ' + M.n('conselho') + ' me pegou usando magia na frente de ' + M.n('comuns') + '. Fui mandad' + o() + ' para a ' + M.n('prisaoMagica') + '! ⛓️', [{ t: '⛓️ Prisão', c: 'bad' }], 'bad', M.n('conselho'));
            return;
          }
          const fine = s.char.age >= 18 ? E.base(R.int(300, 900)) : 0;
          s.money -= fine;
          fin(s.char.age >= 18 ? 'O ' + M.n('conselho') + ' descobriu e me multou em ' + E.money(fine) + '.' : 'Recebi uma carta oficial do ' + M.n('conselho') + ': "Primeira e última advertência."',
            fine ? [{ t: '−' + E.money(fine), c: 'bad' }] : [st('felicidade', -2)], 'bad');
        } else fin(R.pick(['Fiz flores brotarem na calçada e as crianças da praça aplaudiram. Acharam que era truque.', 'Fiz o guarda-chuva de uma senhora se abrir sozinho na chuva. Ela nem desconfiou.']), [st('felicidade', R.int(3, 6))], 'neutral');
        break;
      }
    }
  };

  /* Loja da Travessa */
  M.renderShop = function () {
    const s = MV.state;
    const u = U();
    const lock = s.yearActions[key('loja')] ? 'Você já fez compras este ano.' : null;
    return u.note(E.fmt('Bem-vind' + o() + ' à {rua}! Uma compra por ano.')) + M.uni().loja.map(it => {
      const cost = E.base(it.custo);
      const owned = it.flag && s.flags[it.flag];
      return u.row({ icon: it.icon, title: u.esc(it.nome), sub: owned ? 'Você já tem' : E.money(cost), act: 'mgBuy', arg: it.id, lock: lock || (owned ? 'Você já tem.' : s.money < cost ? 'Dinheiro insuficiente.' : null) });
    }).join('');
  };

  M.buy = function (id) {
    const s = MV.state;
    if (!M.uni()) return;
    const it = M.uni().loja.find(x => x.id === id);
    if (!it || s.yearActions[key('loja')]) return;
    const cost = E.base(it.custo);
    if (s.money < cost) { U().toast('Dinheiro insuficiente.'); return; }
    s.money -= cost;
    s.yearActions[key('loja')] = true;
    if (it.flag) s.flags[it.flag] = true;
    const ctx = { roles: {} };
    const chips = E.apply(it.fx, ctx);
    let t = 'Comprei: ' + it.nome.charAt(0).toLowerCase() + it.nome.slice(1) + '!';
    if (it.familiar) { const p = M.addFamiliar(); t = 'Comprei um ' + p.species + ' ' + p.icon + ' e dei o nome de ' + p.first + '!'; chips.push({ t: '🐾 Novo companheiro', c: 'good' }); }
    chips.push({ t: '−' + E.money(cost), c: 'bad' });
    E.log(t, 'good'); E.afterAction();
    U().result(t, chips, 'good', E.fmt('{rua}'));
    U().backSheet();
  };

  MV.actions.mgDo = id => M.act(id);
  MV.actions.mgShop = () => U().openSheet(E.fmt('{rua}'), M.renderShop);
  MV.actions.mgBuy = id => M.buy(id);
})();
