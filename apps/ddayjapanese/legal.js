// English/한국어 전환: 기본은 영어(Play 스토어 기본 언어), ?lang=ko 또는 #ko 일 때만 한국어
(function () {
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || location.hash.replace('#', '');
  if (lang !== 'ko' && lang !== 'en') lang = 'en';

  document.documentElement.classList.add('js-lang');

  function apply(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll('article[data-section]').forEach((el) => {
      el.hidden = el.dataset.section !== lang;
    });
    document.querySelectorAll('.lang button').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    const h1 = document.querySelector('article[data-section="' + lang + '"] h1');
    const appName = lang === 'ko' ? 'D-day 일본어 ' : 'D-day Japanese ';
    if (h1) document.title = appName + h1.textContent;
  }

  document.querySelectorAll('.lang button').forEach((btn) => {
    btn.addEventListener('click', () => {
      apply(btn.dataset.lang);
      history.replaceState(null, '', '?lang=' + lang);
      window.scrollTo(0, 0);
    });
  });

  apply(lang);
})();
