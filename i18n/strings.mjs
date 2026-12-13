// Wspólna logika: które napisy w kodzie są tekstem dla ludzi (do tłumaczenia).
import { parse } from '@babel/parser';

const SKIP_ATTR = new Set(['className','id','href','src','srcSet','sizes','type','rel','target','role','key','d','viewBox','fill','stroke','xmlns','style','name','htmlFor','method','action','autoComplete','inputMode','pattern','loading','decoding','fetchPriority','as','lang','dir','strokeWidth','strokeLinecap','strokeLinejoin','transform','points','cx','cy','r','x','y','width','height','preserveAspectRatio','media','crossOrigin','referrerPolicy','dateTime','value','form','accept','enterKeyHint','tabIndex','slot','encType','sandbox','allow','fillRule','clipRule','gradientUnits','offset','stopColor','x1','x2','y1','y2']);
const SKIP_PROP = new Set(['@type','@context','@id','className','href','src','slug','id','icon','tone','variant','image','images','color','key','url','link','type','rel','target','path','file','topic','layout','aspect','kind','value','temat','anchor','hash','sizes','srcSet','poster','video','logo','canonical','locale','category','date','dateTime','width','height','position','objectPosition','theme','accent','gradient','pattern','status']);

const LETTER = /[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/;
const POLISH = /[ĄĆĘŁŃÓŚŹŻąćęłńóśźż]/;
export function isHumanText(raw) {
  const s = raw.replace(/\s+/g, ' ').trim();
  if (s.length < 2 || !LETTER.test(s)) return false;
  if (/^(https?:|mailto:|tel:|\/|#|\.\/|\.\.\/|@\/|data:|ref_|rgba?\(|var\(|url\()/.test(s)) return false;
  if (/^[\w.-]+@[\w.-]+$/.test(s)) return false; // e-mail
  if (/^[\w./-]+\.(mjs|js|ts|tsx|css|json|md|webp|avif|jpe?g|png|svg|pdf|mp4|woff2)$/i.test(s)) return false;
  if (/^[a-z][a-zA-Z0-9]*$/.test(s) && !POLISH.test(s)) return false; // identyfikator
  if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(s)) return false; // slug
  const tokens = s.split(' ');
  const classy = t => /[-:\[\]\/]|^(flex|grid|block|hidden|relative|absolute|fixed|sticky|inline|contents|italic|uppercase|lowercase|capitalize|truncate|underline|grow|shrink|border|rounded|shadow|transition|group|peer|container|static|isolate|ring|outline|blur|antialiased|sr-only|prose|transform|invisible|visible|resize|select-none|pointer-events-none)$/.test(t) && !POLISH.test(t);
  if (tokens.every(classy)) return false;
  if (/^[A-Z_][A-Z0-9_]+$/.test(s)) return false; // stała
  if (/^(use client|use server|use strict)$/.test(s)) return false;
  return true;
}

export const norm = s => s.replace(/\s+/g, ' ').trim();

// Zwraca listę {start,end,text,kind} napisów do tłumaczenia w pliku źródłowym.
export function findStrings(code, filename) {
  const ast = parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'], errorRecovery: true });
  const out = [];
  const visit = (node, parent, parentKey) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'ImportDeclaration' || node.type === 'ExportAllDeclaration' || (node.type === 'ExportNamedDeclaration' && node.source)) return;
    if (node.type === 'TSLiteralType' || node.type === 'TSTypeAnnotation' || node.type === 'TSTypeAliasDeclaration' || node.type === 'TSInterfaceDeclaration') return;
    if (node.type === 'Directive' || node.type === 'DirectiveLiteral') return;
    if (node.type === 'CallExpression' && node.callee?.type === 'Identifier' && ['require', 'Error'].includes(node.callee.name)) return;
    if (node.type === 'NewExpression' && node.callee?.name?.endsWith('Error')) return;
    if (node.type === 'CallExpression' && node.callee?.type === 'MemberExpression' && ['log','warn','error','info'].includes(node.callee.property?.name) && node.callee.object?.name === 'console') return;
    if (node.type === 'JSXAttribute') {
      const name = node.name?.name;
      const n = typeof name === 'string' ? name : name?.name;
      if (typeof n === 'string' && (SKIP_ATTR.has(n) || n.startsWith('data-') || (n.startsWith('aria-') && !['aria-label','aria-description','aria-roledescription','aria-valuetext','aria-placeholder'].includes(n)))) return;
    }
    if (node.type === 'ObjectProperty' && !node.computed) {
      const k = node.key?.name ?? node.key?.value;
      if (SKIP_PROP.has(k)) { visit(node.value?.type === 'ObjectExpression' || node.value?.type === 'ArrayExpression' ? node.value : null, node, 'value'); return; }
    }
    if (node.type === 'StringLiteral' && isHumanText(node.value) && !(parent?.type === 'ObjectProperty' && parentKey === 'key') && !(parent?.type === 'MemberExpression' && parentKey === 'property')) {
      if (parent?.type === 'BinaryExpression' && ['===','!==','==','!='].includes(parent.operator)) return;
      if (parent?.type === 'SwitchCase') return;
      out.push({ start: node.start, end: node.end, text: node.value, kind: parent?.type === 'JSXAttribute' ? 'jsxattr' : 'string', quote: code[node.start] });
    }
    if (node.type === 'JSXText' && isHumanText(node.value)) out.push({ start: node.start, end: node.end, text: node.value, kind: 'jsxtext' });
    if (node.type === 'TemplateLiteral' && !(parent?.type === 'TaggedTemplateExpression')) {
      for (const q of node.quasis) if (isHumanText(q.value.cooked ?? q.value.raw)) out.push({ start: q.start, end: q.end, text: q.value.raw, kind: 'quasi' });
    }
    for (const key of Object.keys(node)) {
      if (['loc','start','end','extra','leadingComments','trailingComments','innerComments','range'].includes(key)) continue;
      const v = node[key];
      if (Array.isArray(v)) v.forEach(c => visit(c, node, key));
      else if (v && typeof v.type === 'string') visit(v, node, key);
    }
  };
  visit(ast.program, null, null);
  return out;
}

// Ścieżki wewnętrzne, które w wersjach /en/ i /de/ dostają prefiks języka.
export const ROUTES = new Set(['o-fundacji','jak-pomagamy','dla-firm','pierwsza-gwiazdka','wolontariat','domy-dziecka-warszawa','darowizna','kontakt','przejrzystosc','polityka-prywatnosci','listy-do-swietego-mikolaja','archiwum','aktualnosci','poradniki','dziekujemy','newsletter']);
export const ORIGIN = 'https://fundacjalepszydomlepszejutro.pl';
const HREF_KEYS = new Set(['href','url','link','canonical','item','to','destination']);

export function prefixPath(value, locale, rootAllowed) {
  let m = value.match(/^(https:\/\/fundacjalepszydomlepszejutro\.pl)?(\/[^\s"'`]*)$/);
  if (!m) return null;
  const [, origin = '', p] = m;
  const seg = p.slice(1).split(/[\/?#]/)[0];
  if (ROUTES.has(seg)) return `${origin}/${locale}${p}`;
  if (rootAllowed && (p === '/' || p.startsWith('/#') || p.startsWith('/?'))) return `${origin}/${locale}${p === '/' ? '' : p.slice(1)}`.replace(`/${locale}#`, `/${locale}/#`).replace(`/${locale}?`, `/${locale}/?`) || `/${locale}`;
  return null;
}

// Napisy będące ścieżkami (dosłowne i początki szablonów).
export function findPaths(code) {
  const ast = parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'], errorRecovery: true });
  const out = [];
  const visit = (node, parent, parentKey) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'ImportDeclaration' || node.type === 'ExportAllDeclaration' || (node.type === 'ExportNamedDeclaration' && node.source)) return;
    if (node.type === 'ObjectProperty' && !node.computed && ['@id', 'metadataBase'].includes(node.key?.name ?? node.key?.value)) return;
    const hrefCtx = (parent?.type === 'JSXAttribute' && ['href', 'action'].includes(parent.name?.name)) || (parent?.type === 'ObjectProperty' && parentKey === 'value' && HREF_KEYS.has(parent.key?.name ?? parent.key?.value)) || (parent?.type === 'ArrayExpression');
    if (node.type === 'StringLiteral' && node.value.startsWith('/') || node.type === 'StringLiteral' && node.value.startsWith(ORIGIN)) {
      out.push({ start: node.start, end: node.end, value: node.value, rootAllowed: hrefCtx, jsxAttr: parent?.type === 'JSXAttribute' });
    }
    if (node.type === 'TemplateLiteral') {
      node.quasis.forEach((q, i) => {
        const raw = q.value.raw;
        // Początek szablonu albo ścieżka po ${origin}: `${origin}/aktualnosci/${slug}`.
        if (raw.startsWith('/') || raw.startsWith(ORIGIN)) out.push({ start: q.start, end: q.end, value: raw, rootAllowed: i === 0 && hrefCtx, quasi: true });
      });
    }
    for (const key of Object.keys(node)) {
      if (['loc','start','end','extra','leadingComments','trailingComments','innerComments','range'].includes(key)) continue;
      const v = node[key];
      if (Array.isArray(v)) v.forEach(c => visit(c, node, key));
      else if (v && typeof v.type === 'string') visit(v, node, key);
    }
  };
  visit(ast.program, null, null);
  return out;
}
