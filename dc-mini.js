/* dc-mini: a tiny renderer for the trainer's template ({{holes}}, <sc-if>, <sc-for>, onClick handlers).
   It builds the DOM from the template each time state changes and patches the live page, so
   CSS animations and the typing cursor are not restarted. */
(function () {
  var HOLE = /\{\{\s*([\w.]+)\s*\}\}/g, WHOLE = /^\s*\{\{\s*([\w.]+)\s*\}\}\s*$/;
  function get(scope, path) {
    var parts = path.split('.'), v, sc;
    for (sc = scope; sc; sc = sc.parent) { if (Object.prototype.hasOwnProperty.call(sc.vars, parts[0])) { v = sc.vars[parts[0]]; break; } }
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function whole(scope, attr) { var m = WHOLE.exec(attr || ''); return m ? get(scope, m[1]) : undefined; }
  function text(scope, s) { return s.replace(HOLE, function (m, p) { var v = get(scope, p); return v == null || v === false ? '' : v; }); }
  function kids(node, scope, out) { for (var c = node.firstChild; c; c = c.nextSibling) build(c, scope, out); }
  function build(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(text(scope, node.data))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'helmet') return;
    if (tag === 'sc-if') { if (whole(scope, node.getAttribute('value'))) kids(node, scope, out); return; }
    if (tag === 'sc-for') {
      var list = whole(scope, node.getAttribute('list')) || [], as = node.getAttribute('as');
      for (var i = 0; i < list.length; i++) { var vars = {}; vars[as] = list[i]; vars[as + 'Index'] = i; kids(node, { vars: vars, parent: scope }, out); }
      return;
    }
    var el = document.createElementNS(node.namespaceURI, node.localName);
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name, w = WHOLE.exec(at.value);
      if (name.indexOf('hint-') === 0) continue;
      if (name.length > 2 && name.indexOf('on') === 0 && w) { (el._h || (el._h = {}))[name.slice(2).toLowerCase()] = get(scope, w[1]); continue; }
      if (w && name === 'checked') { el._checked = !!get(scope, w[1]); el.checked = el._checked; continue; }
      if (w && name === 'value' && tag === 'input') { var vv = get(scope, w[1]); el._value = vv == null ? '' : String(vv); el.value = el._value; continue; }
      if (w) { var v = get(scope, w[1]); if (v == null || v === false) continue; el.setAttribute(name, String(v)); }
      else el.setAttribute(name, text(scope, at.value));
    }
    kids(node, scope, el);
    out.appendChild(el);
  }
  function morph(o, n) {
    if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { o.parentNode.replaceChild(n, o); return; }
    if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
    var i, at;
    for (i = o.attributes.length - 1; i >= 0; i--) { if (!n.hasAttribute(o.attributes[i].name)) o.removeAttribute(o.attributes[i].name); }
    for (i = 0; i < n.attributes.length; i++) { at = n.attributes[i]; if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value); }
    o._h = n._h;
    if (n._checked !== undefined && o.checked !== n._checked) o.checked = n._checked;
    if (n._value !== undefined && o.value !== n._value && document.activeElement !== o) o.value = n._value;
    morphKids(o, n);
  }
  function morphKids(o, n) {
    var nc = Array.prototype.slice.call(n.childNodes), i;
    for (i = 0; i < nc.length; i++) { if (i < o.childNodes.length) morph(o.childNodes[i], nc[i]); else o.appendChild(nc[i]); }
    while (o.childNodes.length > nc.length) o.removeChild(o.lastChild);
  }
  window.DCLogic = class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; this._cbs = []; this._queued = false; this._render = null; }
    setState(p, cb) {
      this.state = Object.assign({}, this.state, typeof p === 'function' ? p(this.state) : p);
      if (cb) this._cbs.push(cb);
      if (!this._queued && this._render) { var self = this; this._queued = true; queueMicrotask(function () { self._queued = false; self._render(); var c = self._cbs; self._cbs = []; c.forEach(function (f) { f(); }); }); }
    }
  };
  window.DCMini = {
    mount: function (root, tplContent, Component) {
      var inst = new Component({});
      inst._render = function () {
        var holder = document.createElement('div');
        var vals = inst.renderVals();
        for (var c = tplContent.firstChild; c; c = c.nextSibling) build(c, { vars: vals, parent: null }, holder);
        morphKids(root, holder);
      };
      ['click', 'change', 'input', 'dragstart', 'dragover', 'drop'].forEach(function (type) {
        root.addEventListener(type, function (e) {
          for (var el = e.target; el && el !== root.parentNode; el = el.parentNode) { if (el._h && typeof el._h[type] === 'function') { el._h[type](e); return; } }
        });
      });
      inst._render();
      if (inst.componentDidMount) inst.componentDidMount();
      return inst;
    }
  };
})();
