import ts from 'typescript';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
export const DE = 'video/integralrechnung-inapp';
export const deSrc = (f) => execFileSync('git', ['show', `${DE}:${f}`], {maxBuffer: 1e8}).toString();
const TEXHINT = /\\(text|operatorname|mathrm|textbf|mbox|textsf)\b|\d,\d|\d\.\d|[äöüÄÖÜß„“]/;
const SKIPPROP = /^(position|display|alignItems|justifyContent|flexDirection|overflow|transform|transformOrigin|background|border\w*|boxShadow|fontFamily|whiteSpace|textTransform|letterSpacing|color|fill|stroke\w*|inset|maskImage|WebkitMaskImage|clipPath|filter|layout|viewBox|textAlign|align|baseline|mode|kind|side|src|key|id|type|fontStyle|lineCap|lineJoin|textAlign|textBaseline|k)$/;
export const items = (src, file) => {
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const out = [];
  const cues = [];
  const isTL = file.endsWith('timeline.ts');
  const visit = (n) => {
    if (ts.isImportDeclaration(n) || ts.isTypeNode(n) || ts.isExportDeclaration(n)) return;
    if (ts.isCallExpression(n)) {
      const c = n.expression.getText(sf);
      if (/^(ok|check|must|assert|expect|console\.\w+)$/.test(c)) return;
      if (c === 'W' || c === 'WE' || c === 'TL.W' || c === 'TL.WE') {
        const a = n.arguments[0];
        if (a && ts.isStringLiteralLike(a)) cues.push({s: a.getStart(sf), e: a.end, text: a.text, occ: n.arguments[1]?.getText(sf), c});
        return;
      }
      if (c.endsWith('makeVoiceTimeline')) {
        const g = n.arguments[2];
        g?.elements?.forEach((el) => cues.push({s: el.elements[0].getStart(sf), e: el.elements[0].end, text: el.elements[0].text, occ: el.elements[2]?.getText(sf), gap: el.elements[1].getText(sf)}));
        return;
      }
    }
    if (ts.isNewExpression(n) && n.expression.getText(sf) === 'Error') return;
    if (isTL) return ts.forEachChild(n, visit);
    if (ts.isPropertyAssignment(n) && SKIPPROP.test(n.name.getText(sf)) && ts.isStringLiteralLike(n.initializer)) return;
    if (ts.isJsxAttribute(n) && SKIPPROP.test(n.name.getText(sf))) return;
    if (ts.isJsxText(n)) {
      if (/[A-Za-zÄÖÜäöüß0-9.,:;?!“]/.test(n.text.trim())) out.push({kind: 'jsx', s: n.pos, e: n.end, text: n.text.replace(/\s+/g, ' ').trim(), raw: src.slice(n.pos, n.end)});
      return;
    }
    if (ts.isTaggedTemplateExpression(n)) {
      const t = n.template;
      const raw = src.slice(t.getStart(sf) + 1, t.end - 1);
      if (TEXHINT.test(raw)) out.push({kind: 'raw', s: t.getStart(sf) + 1, e: t.end - 1, text: raw});
      if (ts.isTemplateExpression(t)) t.templateSpans.forEach((x) => visit(x.expression));
      return;
    }
    if (ts.isTemplateExpression(n)) {
      const raw = src.slice(n.getStart(sf) + 1, n.end - 1);
      const plain = raw.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
      if (/[A-Za-zÄÖÜäöüß]{2,}|\d,\d|\d\.\d/.test(plain) && !/gradient|rgba|translate|circle\(|^sfx|^[a-z]+$|scale\(|px|rotate/.test(plain)) out.push({kind: 'tpl', s: n.getStart(sf) + 1, e: n.end - 1, text: raw});
      n.templateSpans.forEach((x) => visit(x.expression));
      return;
    }
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      const p = n.parent;
      if (ts.isBinaryExpression(p) && /==/.test(p.operatorToken.getText(sf))) return;
      if (ts.isCallExpression(p) && /replace|split|join/.test(p.expression.getText(sf))) return;
      const v = n.text;
      if ((/[A-Za-zÄÖÜäöüß]{2,}/.test(v) || /\d,\d|\d\.\d/.test(v)) && !/^#|rgba|gradient|^sfx\/|^voice\/|\.(wav|png|json)$|^\d+px|^0 0$/.test(v)) out.push({kind: ts.isJsxAttribute(p) ? 'attr' : 'str', s: n.getStart(sf), e: n.end, text: v, lit: true});
      return;
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return {out, cues};
};
export const autofix = (s) => s.replace(/=== 'du' \? 'du'/g, "=== 'du' ? 'You'").replace("c.map((v) => (v ? 'w' : 'f')).join", "c.map((v) => (v ? 't' : 'f')).join").replace(/\.replace\('\.', ','\)/g, '').replace(/\.replace\('\.', '\{,\}'\)/g, '').replace(/\{,\}/g, '.').replace(/([\d})]);\\ /g, '$1,\\ ').replace(/join\('; '\)/g, "join(', ')").replace(/\/,\$\//g, '/\\.$/');
export const FILES = ['Video.tsx', 'scene.ts', 'math.ts'];
