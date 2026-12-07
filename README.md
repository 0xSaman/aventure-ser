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
- Ligar o formulário da lista de espera (por exemplo Formspree ou Google Forms). Hoje o botão não envia nada.
- Apontar o domínio `aventure-ser.com.br` para a hospedagem nova.

Contato para reservas: WhatsApp (41) 98894-0060.
