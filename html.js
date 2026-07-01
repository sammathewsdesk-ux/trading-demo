// ============================================================================
// html`` — a tiny JSX-in-template-literals tag bound to React.createElement.
// A self-contained replacement for `htm` so the app has ZERO external runtime
// dependencies (works fully offline / behind strict firewalls). Supports the
// exact syntax this app uses: host + component tags, self-closing, `<//>` /
// `</tag>` closing, static + `${}` attributes, boolean attributes, `${}`
// children (strings, numbers, elements, arrays, false/null), spread `${obj}`,
// HTML comments, and React-correct attribute names (class→className, hyphenated
// SVG attrs → camelCase). Verified against React 19 via SSR (see build checks).
// ============================================================================
import React from 'react';

const VNODE = Symbol('vnode');

function normalizeName(name) {
  if (name === 'class') return 'className';
  if (name === 'for') return 'htmlFor';
  if (name.slice(0, 5) === 'data-' || name.slice(0, 5) === 'aria-') return name;
  if (name.indexOf('-') > -1) return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  return name;
}

function parse(statics, values) {
  const root = { tag: null, props: null, children: [], [VNODE]: true };
  const stack = [root];
  const cur = () => stack[stack.length - 1];
  let mode = 'TEXT';
  let buffer = '';
  let attrName = '';
  let quote = '';
  let dashes = 0;

  const pushText = () => {
    if (!buffer) return;
    const cleaned = buffer.replace(/^\s*\n\s*|\s*\n\s*$/g, '');
    if (cleaned) cur().children.push(cleaned);
    buffer = '';
  };
  const open = (tag) => {
    const node = { tag, props: null, children: [], [VNODE]: true };
    cur().children.push(node);
    stack.push(node);
  };
  const setProp = (name, value) => {
    const node = cur();
    if (!node.props) node.props = {};
    node.props[normalizeName(name)] = value;
  };
  const closeTag = () => { if (stack.length > 1) stack.pop(); };
  const ws = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f';

  for (let i = 0; i < statics.length; i++) {
    const s = statics[i];
    for (let j = 0; j < s.length; j++) {
      const c = s[j];
      if (mode === 'COMMENT') {
        if (c === '-') dashes++;
        else if (c === '>' && dashes >= 2) { mode = 'TEXT'; dashes = 0; }
        else dashes = 0;
      } else if (mode === 'TEXT') {
        if (c === '<') { pushText(); mode = 'OPEN'; }
        else buffer += c;
      } else if (mode === 'OPEN') {
        if (c === '/') mode = 'CLOSE';
        else if (c === '!') { mode = 'COMMENT'; dashes = 0; }
        else if (ws(c)) { /* skip */ }
        else if (c === '>') mode = 'TEXT';
        else { buffer = c; mode = 'TAGNAME'; }
      } else if (mode === 'TAGNAME') {
        if (ws(c)) { open(buffer); buffer = ''; mode = 'ATTRS'; }
        else if (c === '/') { open(buffer); buffer = ''; mode = 'SELFCLOSE'; }
        else if (c === '>') { open(buffer); buffer = ''; mode = 'TEXT'; }
        else buffer += c;
      } else if (mode === 'CLOSE') {
        if (c === '>') { closeTag(); mode = 'TEXT'; }
      } else if (mode === 'SELFCLOSE') {
        if (c === '>') { closeTag(); mode = 'TEXT'; }
      } else if (mode === 'ATTRS') {
        if (ws(c)) { /* skip */ }
        else if (c === '>') mode = 'TEXT';
        else if (c === '/') mode = 'SELFCLOSE';
        else { attrName = c; mode = 'ATTRNAME'; }
      } else if (mode === 'ATTRNAME') {
        if (c === '=') mode = 'ATTRVAL';
        else if (ws(c)) { setProp(attrName, true); attrName = ''; mode = 'ATTRS'; }
        else if (c === '/') { setProp(attrName, true); attrName = ''; mode = 'SELFCLOSE'; }
        else if (c === '>') { setProp(attrName, true); attrName = ''; mode = 'TEXT'; }
        else attrName += c;
      } else if (mode === 'ATTRVAL') {
        if (c === '"' || c === "'") { quote = c; buffer = ''; mode = 'ATTRVAL_Q'; }
        else if (ws(c)) { if (buffer) { setProp(attrName, buffer); buffer = ''; attrName = ''; mode = 'ATTRS'; } }
        else if (c === '>') { if (buffer) setProp(attrName, buffer); buffer = ''; attrName = ''; mode = 'TEXT'; }
        else buffer += c;
      } else if (mode === 'ATTRVAL_Q') {
        if (c === quote) { setProp(attrName, buffer); buffer = ''; attrName = ''; quote = ''; mode = 'ATTRS'; }
        else buffer += c;
      }
    }
    // Inject the interpolated value at the boundary between statics[i]/[i+1]
    if (i < values.length) {
      const v = values[i];
      if (mode === 'TEXT') { pushText(); cur().children.push(v); }
      else if (mode === 'OPEN') { open(v); mode = 'ATTRS'; }
      else if (mode === 'TAGNAME') { open(buffer || v); buffer = ''; mode = 'ATTRS'; }
      else if (mode === 'ATTRVAL') { setProp(attrName, v); attrName = ''; buffer = ''; mode = 'ATTRS'; }
      else if (mode === 'ATTRVAL_Q') { buffer += (v == null ? '' : String(v)); }
      else if (mode === 'ATTRS') { if (v && typeof v === 'object') { const n = cur(); n.props = Object.assign(n.props || {}, v); } }
    }
  }
  pushText();
  return root.children;
}

function toEl(n) {
  if (n && n[VNODE]) return React.createElement(n.tag, n.props, ...n.children.map(toEl));
  return n;
}

export function html(statics, ...values) {
  const els = parse(statics, values).map(toEl);
  return els.length <= 1 ? (els.length ? els[0] : null) : els;
}

export const {
  useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback,
  useContext, useReducer, createContext, Fragment, createElement,
} = React;

export { React };
