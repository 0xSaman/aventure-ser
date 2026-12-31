// Ícones do site (traço de 24x24). Usados pelo site e pelo painel.
window.AVENTURE_ICONES = {
  rapel: { nome: 'Rapel', d: '<rect x="7" y="2.5" width="10" height="19" rx="5"/><path d="M12 7v7"/>' },
  trilha: { nome: 'Trilha / montanha', d: '<path d="M3 20l6-10 4 6 3-4 5 8z"/>' },
  cachoeira: { nome: 'Cachoeira', d: '<path d="M4 3h16"/><path d="M7 3v10M12 3v14M17 3v10"/><path d="M3 19c2 0 2 2 4.5 2S10 19 12 19s2 2 4.5 2S19 19 21 19"/>' },
  camping: { nome: 'Camping', d: '<path d="M3 20L12 4l9 16z"/><path d="M9 20l3-6 3 6"/>' },
  viagem: { nome: 'Viagem', d: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>' },
  floresta: { nome: 'Folha / floresta', d: '<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19l8-8"/>' },
  reiki: { nome: 'Reiki / flor', d: '<path d="M12 20c-4 0-8-3-8-7 3 0 6 2 8 5 2-3 5-5 8-5 0 4-4 7-8 7z"/><path d="M12 18c-2-3-2-8 0-12 2 4 2 9 0 12z"/>' },
  rio: { nome: 'Rio / mar', d: '<path d="M3 8c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/><path d="M3 14c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/><path d="M3 20c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/>' },
  escudo: { nome: 'Segurança', d: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>' },
  pessoas: { nome: 'Pessoas', d: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6"/>' },
  socorro: { nome: 'Primeiros socorros', d: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M9 6V4h6v2M12 10v6M9 13h6"/>' },
  respiracao: { nome: 'Respiração / vento', d: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h7"/>' },
  roda: { nome: 'Roda / grupo', d: '<circle cx="12" cy="6.5" r="2.5"/><circle cx="5" cy="15" r="2.5"/><circle cx="19" cy="15" r="2.5"/><path d="M8.5 21a3.5 3.5 0 0 1 7 0"/>' },
  estrela: { nome: 'Estrela', d: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>' }
};
window.aventureIcone = function (nome, tam, cor) {
  var i = window.AVENTURE_ICONES[nome] || window.AVENTURE_ICONES.trilha;
  return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" stroke="' + cor +
    '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + i.d + '</svg>';
};
