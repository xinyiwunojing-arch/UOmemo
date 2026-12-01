// 全ページ共通のヘッダー(目次へのリンク)。各ページで <body> のすぐ下に <script src="header.js"></script> を置く
// 色は各ページの :root の変数(--line, --link)を使う
(() => {
  const style = document.createElement("style");
  style.textContent = `
header.site { margin:-16px -16px 16px; padding:.5rem 16px; border-bottom:1px solid var(--line); }
header.site a { display:block; max-width:960px; margin:0 auto; font-weight:bold; text-decoration:none; }
`;
  document.head.appendChild(style);
  const h = document.createElement("header");
  h.className = "site";
  h.innerHTML = '<a href="index.html">目次</a>';
  document.body.prepend(h);
})();
