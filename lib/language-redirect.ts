/**
 * Automatyczny wybór języka przy pierwszej wizycie na polskiej stronie.
 * Przenosi na /en/ lub /de/, gdy przeglądarka woli angielski lub niemiecki i nie ma polskiego wyżej na liście.
 * Nie działa dla robotów (zawsze widzą wersję polską), po ręcznym wyborze języka ani drugi raz w tej samej sesji.
 */
export const LANGUAGE_REDIRECT_SCRIPT = `(function(){try{var u=navigator.userAgent||'';if(/bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebookexternalhit|preview|lighthouse|headless|semrush|ahrefs|senuto|perplexity|openai|claude|anthropic|gpt/i.test(u))return;var p=location.pathname;if(/^\\/(en|de)(\\/|$)/.test(p)||/^\\/(admin|api)(\\/|$)/.test(p))return;if(localStorage.getItem('fundacja_lang'))return;if(sessionStorage.getItem('fundacja_lang_auto'))return;sessionStorage.setItem('fundacja_lang_auto','1');var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];for(var i=0;i<l.length;i++){var c=String(l[i]).toLowerCase().slice(0,2);if(c==='pl')return;if(c==='en'||c==='de'){location.replace('/'+c+(p==='/'?'/':p)+location.search+location.hash);return}}}catch(e){}})();`;
