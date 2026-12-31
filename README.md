# Aventure-ser — site

Novo site de **Aventure-ser** (Monica Claure · aventura com propósito), com base no Instagram [@aventure_ser](https://www.instagram.com/aventure_ser/).

Site estático em HTML e CSS, sem etapa de build. Pode ser publicado direto na Vercel, no Netlify ou no GitHub Pages.

## Estrutura

```
index.html                      Home: agenda, experiências, método, grupos, equipe, FAQ e lista de espera
passeios/vale-da-utopia.html    Página do passeio (modelo para os outros passeios)
assets/css/site.css             Ajustes responsivos
assets/img/                     Fotos tiradas do Instagram (640 px de largura)
design/                         Arquivos-fonte do design no Claude (canvas)
```

## Ver no computador

Abra o `index.html` no navegador, ou rode:

```
npx serve .
```

## Antes de publicar

- Preencher os campos entre colchetes, como `[VALOR]`, `[confirmar]`, `[hora]` e `[e-mail]`.
- Trocar as fotos pelos arquivos originais em alta resolução e acrescentar uma foto do Kayo Bruno.
- Criar páginas para os outros passeios (Treze de Maio, Massiambu, Pedra Branca, Cambirela) copiando `passeios/vale-da-utopia.html`.
- Apontar o domínio `aventure-ser.com.br` para a hospedagem nova.

Contato para reservas: WhatsApp (41) 98894-0060.

## Painel de conteúdo (/admin)

A Monica edita a agenda, as experiências, a galeria, a equipe, os depoimentos, as dúvidas, os textos e o contato em `/admin`, e vê os cadastros da Lista VIP. As mudanças aparecem no site na hora, sem novo deploy.

- O conteúdo fica num projeto Supabase (tabelas `textos`, `itens`, `lista_vip`, `admins` e o bucket de fotos `fotos`).
- `assets/js/config.js` tem a URL e a chave pública do projeto.
- `assets/js/conteudo.js` monta a home com o conteúdo do banco. Se o banco não responder, fica o conteúdo que já vem no HTML.
- `supabase/01-estrutura.sql` cria tabelas, regras de acesso e o bucket. `supabase/02-conteudo-inicial.sql` copia o conteúdo atual do site.
- Para liberar alguém no painel: `insert into public.admins (email) values ('email@exemplo.com');`
- No Supabase, em Authentication → URL Configuration, a Site URL deve ser o endereço do site com `/admin/` (por exemplo `https://www.aventure-ser.com.br/admin/`), para o link de acesso por e-mail funcionar.
