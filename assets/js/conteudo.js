/* Aventure-ser · carrega o conteúdo editado no painel (/admin) e monta a home.
   Se o banco estiver fora do ar, o site continua com o conteúdo que já vem no HTML. */
(function () {
  var C = window.AVENTURE_CONFIG || {};
  if (!C.supabaseUrl || !C.supabaseKey || C.supabaseUrl.indexOf('SEU-PROJETO') >= 0) return;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var br = function (s) { return esc(s).replace(/\n/g, '<br>'); };
  var ic = function (n, t, c) { return window.aventureIcone ? window.aventureIcone(n, t, c) : ''; };
  var T = {}, I = {};
  var wa = function (msg) {
    return 'https://wa.me/' + (T.whatsapp || '5541988940060').replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  };
  var hoje = function () {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var ddmm = function (iso) { var p = String(iso || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] : esc(iso); };
  var txt = function (sel, chave) { var el = $(sel); if (el && T[chave] != null && T[chave] !== '') el.textContent = T[chave]; return el; };
  var foto = function (src) { return esc(src || ''); };

  function proximas() {
    var h = hoje();
    return (I.agenda || []).filter(function (a) { return !a.data || a.data >= h; })
      .sort(function (a, b) { return String(a.data).localeCompare(String(b.data)); });
  }

  function montarHero() {
    var ch = $('#topo p.rise');
    if (ch && T.hero_chamada) ch.innerHTML = ic('trilha', 20, '#C8F169') + esc(T.hero_chamada);
    txt('#topo h1', 'hero_titulo');
    txt('#topo p.d2', 'hero_texto');
    var img = $('#topo img.hero-img');
    if (img && T.hero_foto) img.src = T.hero_foto;
    var st = $('#topo .d4');
    if (st && I.destaques) {
      st.innerHTML = I.destaques.map(function (d) {
        return '<div style="display:flex;gap:12px;align-items:flex-start">' + ic(d.icone, 26, '#C8F169') +
          '<div><div style="font-family:\'Bricolage Grotesque\',sans-serif;font-size:30px;font-weight:700">' + esc(d.valor) +
          '</div><div style="font-size:14px;color:#B9C4BB">' + esc(d.rotulo) + '</div></div></div>';
      }).join('');
      st.style.display = I.destaques.length ? '' : 'none';
    }
    var card = $('#topo .card-flutuante'), prox = proximas()[0];
    if (card) {
      if (!prox) { card.style.display = 'none'; return; }
      card.style.display = '';
      var linhas = card.children;
      if (linhas[1]) linhas[1].textContent = prox.titulo || '';
      if (linhas[2]) linhas[2].textContent = (prox.data ? ddmm(prox.data) : '') + (prox.local ? ' · ' + prox.local : '');
    }
  }

  function montarAgenda() {
    var cab = $('#agenda > div > div:first-child');
    if (cab) { txt('#agenda > div > div:first-child p', 'agenda_chamada'); txt('#agenda > div > div:first-child h2', 'agenda_titulo'); }
    var grade = $('#agenda > div > div:nth-child(2)');
    if (!grade || !I.agenda) return;
    var lista = proximas();
    if (!lista.length) {
      grade.innerHTML = '<div style="grid-column:1/-1;background:#FFFFFF;border-radius:22px;padding:32px;text-align:center">' +
        '<h3 style="margin:0 0 8px;font-size:26px">Novas datas em breve</h3>' +
        '<p style="margin:0 0 20px;color:#4A5A50;font-size:16px">Entre na lista ou chame no WhatsApp para saber das próximas saídas.</p>' +
        '<a href="' + wa('Olá, Monica! Quero receber a agenda do mês.') + '" target="_blank" rel="noopener" style="background:#10291B;color:#F3EFE4;font-weight:600;padding:14px 24px;border-radius:999px;text-decoration:none;display:inline-block">Receber a agenda no WhatsApp</a></div>';
      return;
    }
    grade.innerHTML = lista.map(function (a) {
      var quando = a.data ? ddmm(a.data) : '';
      var msg = 'Olá, Monica! Quero reservar: ' + (a.titulo || 'uma aventura') + (quando ? ' (' + quando + ')' : '') + '.';
      return '<article class="lift" style="background:#FFFFFF;border-radius:22px;padding:28px;display:flex;flex-direction:column;gap:14px">' +
        '<span style="font-family:\'Bricolage Grotesque\',sans-serif;font-size:40px;font-weight:800;color:#2E5A3C">' + esc(quando) + '</span>' +
        '<div style="display:flex;gap:12px;align-items:center"><span style="width:40px;height:40px;border-radius:999px;background:#E3EBDC;display:inline-flex;align-items:center;justify-content:center;flex:0 0 40px">' +
        ic(a.icone, 22, '#1E3D2A') + '</span><h3 style="margin:0;font-size:24px;line-height:1.2">' + esc(a.titulo) + '</h3></div>' +
        '<p style="margin:0;font-size:15px;line-height:1.5;color:#4A5A50">' + esc([a.local, a.descricao].filter(Boolean).join('. ')) + '</p>' +
        (a.preco ? '<p style="margin:0;font-size:15px;color:#4A5A50">' + esc(a.preco) + '</p>' : '') +
        (a.link ? '<a href="' + esc(a.link) + '" style="font-weight:600;font-size:15px">Ver detalhes do passeio →</a>' : '') +
        '<a href="' + wa(msg) + '" target="_blank" rel="noopener" style="margin-top:auto;background:#10291B;color:#F3EFE4;font-weight:600;padding:14px 20px;border-radius:999px;text-decoration:none;text-align:center">Reservar</a></article>';
    }).join('');
  }

  function montarExperiencias() {
    txt('#experiencias > div > p', 'experiencias_chamada');
    txt('#experiencias > div > h2', 'experiencias_titulo');
    var grade = $('#experiencias > div > div');
    if (!grade || !I.experiencias) return;
    grade.innerHTML = I.experiencias.map(function (e) {
      var href = e.mensagem ? wa(e.mensagem) : '#agenda';
      var alvo = e.mensagem ? ' target="_blank" rel="noopener"' : '';
      return '<article class="lift" style="background:#FFFFFF;border-radius:22px;overflow:hidden;position:relative">' +
        (e.foto ? '<img loading="lazy" src="' + foto(e.foto) + '" alt="' + esc(e.titulo) + '" style="display:block;width:100%;height:220px;object-fit:cover">' : '<div style="height:40px"></div>') +
        '<div style="padding:24px;position:relative"><span style="position:absolute;top:-28px;right:20px"><span style="width:56px;height:56px;border-radius:999px;background:#C8F169;display:inline-flex;align-items:center;justify-content:center">' +
        ic(e.icone, 28, '#0B1F14') + '</span></span><h3 style="margin:0 0 10px;font-size:24px">' + esc(e.titulo) + '</h3>' +
        '<p style="margin:0 0 16px;font-size:15px;line-height:1.55;color:#4A5A50">' + br(e.texto) + '</p>' +
        (e.botao ? '<a href="' + href + '"' + alvo + ' style="font-weight:600;font-size:15px">' + esc(e.botao) + ' →</a>' : '') + '</div></article>';
    }).join('');
  }

  function montarMetodo() {
    txt('#metodo .bloco-escuro > p', 'metodo_chamada');
    txt('#metodo .bloco-escuro > h2', 'metodo_titulo');
    var grade = $('#metodo .bloco-escuro > div');
    if (!grade || !I.metodo) return;
    grade.innerHTML = I.metodo.map(function (m, i) {
      return '<div><div style="display:flex;align-items:center;gap:14px"><span style="width:52px;height:52px;border-radius:999px;background:#2E5A3C;display:inline-flex;align-items:center;justify-content:center;flex:0 0 52px">' +
        ic(m.icone, 26, '#C8F169') + '</span><span style="font-family:\'Bricolage Grotesque\',sans-serif;font-size:44px;font-weight:800;color:#C8F169">' +
        String(i + 1).padStart(2, '0') + '</span></div><h3 style="margin:8px 0;font-size:22px">' + esc(m.titulo) +
        '</h3><p style="margin:0;font-size:15px;line-height:1.55;color:#D5DCD3">' + br(m.texto) + '</p></div>';
    }).join('');
  }

  function montarGrupos() {
    var col = $('#grupos > div > div');
    if (!col) return;
    var ps = col.querySelectorAll(':scope > p');
    if (ps[0] && T.grupos_chamada) ps[0].textContent = T.grupos_chamada;
    if (ps[1] && T.grupos_texto) ps[1].textContent = T.grupos_texto;
    txt('#grupos h2', 'grupos_titulo');
    var ul = col.querySelector('ul');
    if (ul && T.grupos_lista != null) {
      ul.innerHTML = T.grupos_lista.split('\n').filter(function (l) { return l.trim(); }).map(function (l) {
        return '<li style="display:flex;align-items:center;gap:10px"><span style="width:26px;height:26px;border-radius:999px;background:#C8F169;display:inline-flex;align-items:center;justify-content:center;flex:0 0 26px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0B1F14" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg></span>' + esc(l.trim()) + '</li>';
      }).join('');
    }
    var img = $('#grupos > div > img');
    if (img && T.grupos_foto) img.src = T.grupos_foto;
  }

  function montarEquipe() {
    txt('#equipe > div > p', 'equipe_chamada');
    txt('#equipe > div > h2', 'equipe_titulo');
    var grade = $('#equipe > div > div');
    if (!grade || !I.equipe) return;
    grade.innerHTML = I.equipe.map(function (p) {
      var f = p.foto ? '<img loading="lazy" src="' + foto(p.foto) + '" alt="' + esc(p.nome) + '" style="flex:0 0 120px;width:120px;height:140px;object-fit:cover;border-radius:18px">'
        : '<div style="flex:0 0 120px;height:140px;border-radius:18px;background:#CBD8C4;display:flex;align-items:center;justify-content:center">' + ic('pessoas', 40, '#2E5A3C') + '</div>';
      return '<article class="lift" style="background:#FFFFFF;border-radius:24px;padding:28px;display:flex;gap:24px;align-items:flex-start">' + f +
        '<div><h3 style="margin:0;font-size:26px">' + esc(p.nome) + '</h3><p style="margin:4px 0 12px;font-size:14px;font-weight:600;color:#2E5A3C">' + esc(p.funcao) +
        '</p><p style="margin:0;font-size:15px;line-height:1.55;color:#4A5A50">' + br(p.bio) + '</p></div></article>';
    }).join('');
  }

  function montarDepoimentos() {
    txt('#depoimentos h2', 'depoimentos_titulo');
    var sec = $('#depoimentos'), grade = $('#depoimentos > div > div');
    if (!grade || !I.depoimentos) return;
    if (sec) sec.style.display = I.depoimentos.length ? '' : 'none';
    grade.innerHTML = I.depoimentos.map(function (d) {
      return '<figure class="lift" style="margin:0;background:#FFFFFF;border-radius:22px;padding:28px">' + ic('floresta', 28, '#2E5A3C') +
        '<blockquote style="margin:0;font-size:18px;line-height:1.5">' + br(d.texto) + '</blockquote><figcaption style="margin-top:20px;font-size:14px;color:#4A5A50">' +
        esc([d.nome, d.passeio].filter(Boolean).join(' · ')) + '</figcaption></figure>';
    }).join('');
  }

  function montarGaleria() {
    var user = (T.instagram || 'aventure_ser').replace(/^@/, '');
    var h2 = $('#instagram h2'); if (h2) h2.textContent = 'Siga a aventura @' + user;
    document.querySelectorAll('a[href*="instagram.com/"]').forEach(function (a) { a.href = 'https://www.instagram.com/' + user + '/'; });
    var grade = $('#instagram > div > div:nth-child(2)');
    if (!grade || !I.galeria) return;
    grade.innerHTML = I.galeria.map(function (g) {
      return '<img loading="lazy" src="' + foto(g.foto) + '" alt="' + esc(g.alt || 'Foto do Instagram @' + user) + '" style="display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px">';
    }).join('');
  }

  function montarFaq() {
    var h2 = txt('#faq h2', 'faq_titulo');
    var box = $('#faq > div');
    if (!box || !I.faq) return;
    box.querySelectorAll('details').forEach(function (d) { d.remove(); });
    box.insertAdjacentHTML('beforeend', I.faq.map(function (f, i) {
      var ult = i === I.faq.length - 1 ? 'border-bottom:1px solid #D5CDB8;' : '';
      return '<details' + (i === 0 ? ' open' : '') + ' style="border-top:1px solid #D5CDB8;' + ult + 'padding:22px 0"><summary style="font-size:20px;font-weight:600;cursor:pointer">' +
        esc(f.pergunta) + '</summary><p style="margin:14px 0 0;font-size:16px;line-height:1.6;color:#4A5A50">' + br(f.resposta) + '</p></details>';
    }).join(''));
  }

  function montarCtaRodape() {
    txt('#cta h2', 'cta_titulo');
    txt('#cta h2 + p', 'cta_texto');
    var frase = $('footer p'); if (frase && T.rodape_frase) frase.textContent = T.rodape_frase;
    var num = (T.whatsapp || '').replace(/\D/g, '');
    if (num) document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      a.href = a.href.replace(/wa\.me\/\d+/, 'wa.me/' + num);
      if (T.whatsapp_exibicao && /^WhatsApp \(/.test(a.textContent)) a.textContent = 'WhatsApp ' + T.whatsapp_exibicao;
    });
    var contato = $('footer a[href*="wa.me/"]');
    if (contato && contato.parentNode) {
      var bloco = contato.parentNode, ult = bloco.lastChild;
      if (ult && ult.nodeType === 3 && /\[e-mail\]|@/.test(ult.textContent)) ult.textContent = T.email || '';
      else if (T.email && ult && ult.nodeType === 3) ult.textContent = T.email;
    }
  }

  function montar() {
    [montarHero, montarAgenda, montarExperiencias, montarMetodo, montarGrupos, montarEquipe,
      montarDepoimentos, montarGaleria, montarFaq, montarCtaRodape].forEach(function (f) {
      try { f(); } catch (e) { console.warn('Aventure-ser:', f.name, e); }
    });
  }

  function aplicar(dados) {
    T = {}; I = {};
    (dados.textos || []).forEach(function (t) { T[t.chave] = t.valor; });
    (dados.itens || []).forEach(function (it) { (I[it.secao] = I[it.secao] || []).push(it.dados || {}); });
    montar();
  }

  var CACHE = 'aventure-conteudo-v1';
  try { var c = JSON.parse(localStorage.getItem(CACHE) || 'null'); if (c) aplicar(c); } catch (e) {}

  var h = { apikey: C.supabaseKey, Authorization: 'Bearer ' + C.supabaseKey };
  var base = C.supabaseUrl.replace(/\/$/, '') + '/rest/v1/';
  Promise.all([
    fetch(base + 'textos?select=chave,valor', { headers: h }).then(function (r) { if (!r.ok) throw r; return r.json(); }),
    fetch(base + 'itens?select=secao,dados&visivel=eq.true&order=secao.asc,ordem.asc', { headers: h }).then(function (r) { if (!r.ok) throw r; return r.json(); })
  ]).then(function (res) {
    var dados = { textos: res[0], itens: res[1] };
    aplicar(dados);
    try { localStorage.setItem(CACHE, JSON.stringify(dados)); } catch (e) {}
  }).catch(function (e) { console.warn('Aventure-ser: conteúdo do painel indisponível', e); });

  // Lista VIP
  var form = $('#cta form');
  if (form) {
    var botao = form.querySelector('button');
    var ins = form.querySelectorAll('input');
    if (ins[0]) { ins[0].name = 'nome'; ins[0].required = true; ins[0].autocomplete = 'name'; }
    if (ins[1]) { ins[1].name = 'whatsapp'; ins[1].required = true; ins[1].autocomplete = 'tel'; ins[1].placeholder = '(48) 99999-9999'; }
    if (botao) botao.type = 'submit';
    var aviso = document.createElement('p');
    aviso.setAttribute('role', 'status');
    aviso.style.cssText = 'margin:4px 0 0;font-size:15px;font-weight:600;color:#0B1F14;min-height:1em';
    form.appendChild(aviso);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = (ins[0].value || '').trim(), tel = (ins[1].value || '').trim();
      if (!nome || tel.replace(/\D/g, '').length < 10) { aviso.textContent = 'Confira o nome e o WhatsApp com DDD.'; return; }
      botao.disabled = true; aviso.textContent = 'Enviando…';
      fetch(base + 'lista_vip', {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, h),
        body: JSON.stringify({ nome: nome.slice(0, 120), whatsapp: tel.slice(0, 25) })
      }).then(function (r) {
        if (!r.ok) throw r;
        form.reset(); aviso.textContent = 'Pronto! Você está na lista e fica sabendo das saídas primeiro.';
      }).catch(function () {
        aviso.innerHTML = 'Não deu para salvar agora. <a href="' + wa('Olá, Monica! Quero entrar na lista VIP. Meu nome é ' + nome + '.') + '" target="_blank" rel="noopener" style="color:#0B1F14">Entrar pelo WhatsApp</a>.';
      }).then(function () { botao.disabled = false; });
    });
  }
})();
