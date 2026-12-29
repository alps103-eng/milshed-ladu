var _excluded = ["_rawRow"];
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// app.js

var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzn4EvvzN99et-k-N0gqaBuN1-82SDGHwc7l7P6zd9YHqZcFhkg5tkbkO557c6GcSlnBg/exec";
var LOCALSTORAGE_KEY = 'milshed_inventory_updates_adress_new';
var MANIFEST_GROUPS_KEY = 'milshed_manifest_groups_v1';
var SHELF_ALIASES_KEY = 'milshed_shelf_aliases_v1';
var products = [];
var currentRow = "";
var selectedShelves = new Set();
var spreadsheetSearchTimer = null;
var manifestGroups = [];
var shelfAliases = {};
var editingManifestGroupId = null;
var xlsxLoadCallbacks = [];
var escapeHtml = function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
};
var normalizeText = function normalizeText(str) {
  var text = String(str);
  var normalized = typeof text.normalize === 'function' ? text.normalize("NFD") : text;
  return normalized.replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
};
var normalizeShelfName = function normalizeShelfName(value) {
  return String(value || '').trim().toUpperCase();
};
var readLocalJson = function readLocalJson(key, fallback) {
  try {
    var stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    return fallback;
  }
};
function saveManifestGroups() {
  localStorage.setItem(MANIFEST_GROUPS_KEY, JSON.stringify(manifestGroups));
}
function saveShelfAliases() {
  localStorage.setItem(SHELF_ALIASES_KEY, JSON.stringify(shelfAliases));
}
function resolveShelfName(name) {
  var resolved = normalizeShelfName(name);
  var visited = new Set();
  while (shelfAliases[resolved] && !visited.has(resolved)) {
    visited.add(resolved);
    resolved = normalizeShelfName(shelfAliases[resolved]);
  }
  return resolved;
}
function createManifestGroupId() {
  return "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 8));
}
function getQueryParameter(name) {
  var query = window.location.search.replace(/^\?/, '').split('&');
  for (var i = 0; i < query.length; i++) {
    var pair = query[i].split('=');
    if (decodeURIComponent(pair[0].replace(/\+/g, ' ')) === name) {
      return decodeURIComponent((pair.slice(1).join('=') || '').replace(/\+/g, ' '));
    }
  }
  return null;
}
window.onload = function () {
  var saved = localStorage.getItem(LOCALSTORAGE_KEY);
  if (saved) {
    products = JSON.parse(saved);
    // Add _rawRow from productData for export functionality
    if (typeof productData !== 'undefined') {
      products.forEach(function (p) {
        var original = productData.find(function (op) {
          return op['Product ID'] === p['Product ID'];
        });
        if (original && original._rawRow) p._rawRow = original._rawRow;
      });
    }
  } else {
    products = typeof productData !== 'undefined' ? productData : [];
  }

  // Migrate single EAN13 to array format and normalize shelf locations
  products.forEach(function (p) {
    if (typeof p.EAN13 === 'string') {
      p.EAN13 = p.EAN13 && p.EAN13 !== '0' ? [p.EAN13] : [];
    } else if (!Array.isArray(p.EAN13)) {
      p.EAN13 = [];
    }
    if (!p['Stock Location'] && p.Location) {
      p['Stock Location'] = p.Location;
    }
    p.Location = normalizeShelfName(p.Location);
    p['Stock Location'] = normalizeShelfName(p['Stock Location']);
  });
  var storedGroups = readLocalJson(MANIFEST_GROUPS_KEY, []);
  manifestGroups = Array.isArray(storedGroups) ? storedGroups.filter(function (group) {
    return group && typeof group.name === 'string' && Array.isArray(group.shelves);
  }).map(function (group) {
    return {
      id: String(group.id || createManifestGroupId()),
      name: group.name.trim(),
      shelves: _toConsumableArray(new Set(group.shelves.map(normalizeShelfName).filter(Boolean)))
    };
  }) : [];
  var storedAliases = readLocalJson(SHELF_ALIASES_KEY, {});
  shelfAliases = {};
  if (storedAliases && _typeof(storedAliases) === 'object' && !Array.isArray(storedAliases)) {
    Object.keys(storedAliases).forEach(function (oldName) {
      var normalizedOldName = normalizeShelfName(oldName);
      var normalizedNewName = normalizeShelfName(storedAliases[oldName]);
      if (normalizedOldName && normalizedNewName) shelfAliases[normalizedOldName] = normalizedNewName;
    });
  }
  updateStats();
  renderProductList("");
  renderDropZone();
  var shelfFromUrl = getQueryParameter('shelf');
  var multiFromUrl = getQueryParameter('multi');
  if (multiFromUrl) {
    enterManifestMode(multiFromUrl.split(',').map(function (s) {
      return decodeURIComponent(s);
    }));
  } else if (shelfFromUrl) {
    setRow(decodeURIComponent(shelfFromUrl));
  }
  setInterval(function () {
    pullFromCloud(true);
  }, 30000);
  setupSplitter();
  var searchInput = document.getElementById('productSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      renderProductList(e.target.value);
    });
  }
};
function toggleSearchPanel() {
  var panel = document.getElementById('inputPanel');
  var header = document.querySelector('.sticky-search');
  if (!panel || !header) return;
  panel.classList.toggle('collapsed');
  header.classList.toggle('collapsed');
  var btn = document.getElementById('toggleSearchBtn');
  var isCollapsed = panel.classList.contains('collapsed');
  if (isCollapsed) {
    btn.innerText = '▼';
    btn.title = 'Expand search/products';
  } else {
    btn.innerText = '▲';
    btn.title = 'Collapse search/products';
  }
}
function setupSplitter() {
  var splitter = document.getElementById('splitter');
  var leftPanel = document.getElementById('inputPanel');
  var rightPanel = document.querySelector('.shelf-panel');
  if (!splitter || !leftPanel || !rightPanel) return;
  var isDragging = false;
  var rafId = null;
  var pendingX = 0;
  var setSplitterWidth = function setSplitterWidth(clientX) {
    var container = leftPanel.parentElement;
    if (!container) return;
    var bounds = container.getBoundingClientRect();
    var newWidth = clientX - bounds.left;
    newWidth = Math.max(220, Math.min(newWidth, Math.max(bounds.width * 0.7, 380)));
    leftPanel.style.width = "".concat(newWidth, "px");
    leftPanel.style.flex = '0 0 auto';
    rightPanel.style.flex = '1 1 auto';
  };
  var startDrag = function startDrag() {
    isDragging = true;
    document.body.style.cursor = 'col-resize';
    leftPanel.style.transition = 'none';
    rightPanel.style.transition = 'none';
  };
  var stopDrag = function stopDrag() {
    if (!isDragging) return;
    isDragging = false;
    document.body.style.cursor = '';
    leftPanel.style.transition = '';
    rightPanel.style.transition = '';
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
  var scheduleMove = function scheduleMove(clientX) {
    pendingX = clientX;
    if (rafId) return;
    rafId = requestAnimationFrame(function () {
      setSplitterWidth(pendingX);
      rafId = null;
    });
  };
  splitter.addEventListener('mousedown', function (e) {
    startDrag();
    e.preventDefault();
  });
  document.addEventListener('mouseup', stopDrag);
  document.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    scheduleMove(e.clientX);
  });

  // support touch
  splitter.addEventListener('touchstart', function (e) {
    startDrag();
    e.preventDefault();
  });
  document.addEventListener('touchend', stopDrag);
  document.addEventListener('touchmove', function (e) {
    if (!isDragging) return;
    var touch = e.touches[0];
    scheduleMove(touch.clientX);
  }, {
    passive: false
  });
}
function renderProductList() {
  var query = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var listEl = document.getElementById('productList');
  if (!listEl) return;
  listEl.innerHTML = "";
  var cleanQuery = normalizeText(query);
  var filtered = products.filter(function (p) {
    if (!cleanQuery) return true;
    var id = normalizeText(p['Product ID']);
    var name = normalizeText(p['Nimi']);
    var ean = Array.isArray(p['EAN13']) ? p['EAN13'].map(function (e) {
      return normalizeText(e);
    }).join(' ') : normalizeText(p['EAN13'] || '');
    var code = normalizeText(p['Tootekood']);
    return id.includes(cleanQuery) || name.includes(cleanQuery) || ean.includes(cleanQuery) || code.includes(cleanQuery);
  });
  if (currentRow) {
    filtered.sort(function (a, b) {
      var aIs = (a.Location || "").trim().toUpperCase() === currentRow.toUpperCase();
      var bIs = (b.Location || "").trim().toUpperCase() === currentRow.toUpperCase();
      if (aIs && !bIs) return -1;
      if (!aIs && bIs) return 1;
      return 0;
    });
  }
  filtered.slice(0, 50).forEach(function (p) {
    var productLoc = (p.Location || "").trim().toUpperCase();
    var isAssigned = productLoc !== "";
    var isCurrentShelf = currentRow && productLoc === currentRow.toUpperCase();
    var div = document.createElement('div');
    div.className = "product-card p-3 rounded-xl border shadow-sm ".concat(isCurrentShelf ? 'product-highlight border-amber-300' : isAssigned ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100');
    var contentDiv = document.createElement('div');
    contentDiv.className = "cursor-pointer";
    contentDiv.onclick = function () {
      return handleProductClick(p);
    };
    contentDiv.innerHTML = "\n            <div class=\"flex justify-between text-[9px] mb-1 uppercase font-bold text-left\">\n                <span class=\"text-gray-400\">ID: ".concat(p['Product ID'], "</span>\n                ").concat(isAssigned ? "<span class=\"bg-blue-600 text-white px-2 rounded-full\">".concat(p.Location, "</span>") : '', "\n            </div>\n            <div class=\"text-xs font-bold text-gray-800 leading-tight text-left\">").concat(p['Nimi'], "</div>\n        ");
    div.appendChild(contentDiv);
    var codeDiv = document.createElement('div');
    codeDiv.className = "flex justify-between items-center mt-2 pt-2 border-t border-gray-200";
    codeDiv.innerHTML = "<span class=\"text-[8px] text-gray-500\">Code: ".concat(p['Tootekood'] || 'None', "</span><button class=\"text-blue-600 font-bold text-[8px] hover:underline\">Edit</button>");
    codeDiv.querySelector('button').onclick = function (e) {
      e.stopPropagation();
      editProductCode(p['Product ID']);
    };
    div.appendChild(codeDiv);

    // EAN section with multiple EANs support
    var eanContainer = document.createElement('div');
    eanContainer.className = "mt-1";
    var eanHeader = document.createElement('div');
    eanHeader.className = "flex justify-between items-center";
    eanHeader.innerHTML = "<span class=\"text-[8px] text-gray-500\">EANs:</span><button class=\"text-green-600 font-bold text-[8px] hover:underline\" onclick=\"event.stopPropagation(); addProductEAN('".concat(p['Product ID'], "')\">+ Add</button>");
    eanContainer.appendChild(eanHeader);
    var eans = Array.isArray(p['EAN13']) ? p['EAN13'] : p['EAN13'] ? [p['EAN13']] : [];
    if (eans.length === 0) {
      var noEanDiv = document.createElement('div');
      noEanDiv.className = "text-[8px] text-gray-400 italic mt-1";
      noEanDiv.textContent = "No EANs";
      eanContainer.appendChild(noEanDiv);
    } else {
      eans.forEach(function (ean, index) {
        var eanDiv = document.createElement('div');
        eanDiv.className = "flex justify-between items-center mt-1";
        eanDiv.innerHTML = "<span class=\"text-[8px] text-gray-600\">".concat(ean, "</span><div class=\"flex gap-1\"><button class=\"text-blue-600 font-bold text-[8px] hover:underline\" onclick=\"event.stopPropagation(); editProductEAN('").concat(p['Product ID'], "', ").concat(index, ")\">Edit</button><button class=\"text-red-600 font-bold text-[8px] hover:underline\" onclick=\"event.stopPropagation(); removeProductEAN('").concat(p['Product ID'], "', ").concat(index, ")\">\xD7</button></div>");
        eanContainer.appendChild(eanDiv);
      });
    }
    div.appendChild(eanContainer);
    listEl.appendChild(div);
  });
  if (filtered.length === 0) {
    var msg = currentRow && !isGlobalSearch ? "Riiulil \"".concat(currentRow, "\" pole vastet. (Vajuta \uD83C\uDF10 otsimiseks)") : "Tulemusi ei leitud.";
    listEl.innerHTML = "<div class=\"text-center py-10 text-gray-400 text-xs italic\">".concat(msg, "</div>");
  }
}
function handleProductClick(product) {
  if (currentRow) {
    assignProduct(product['Product ID']);
  } else {
    if (product.Location && product.Location.trim() !== "") {
      setRow(product.Location.trim());
    } else {
      alert("Toode \"".concat(product['Nimi'], "\" pole m\xE4\xE4ratud."));
    }
  }
}
function assignProduct(_x) {
  return _assignProduct.apply(this, arguments);
}
function _assignProduct() {
  _assignProduct = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(id) {
    var shelfName, idx;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          if (currentRow) {
            _context.next = 2;
            break;
          }
          return _context.abrupt("return");
        case 2:
          shelfName = normalizeShelfName(currentRow);
          idx = products.findIndex(function (p) {
            return String(p['Product ID']) === String(id);
          });
          if (idx !== -1) {
            products[idx].Location = shelfName;
            products[idx]['Stock Location'] = shelfName;
            syncToCloud(products[idx]);
            saveAndRefresh();
          }
        case 5:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _assignProduct.apply(this, arguments);
}
function removeProduct(_x2) {
  return _removeProduct.apply(this, arguments);
}
function _removeProduct() {
  _removeProduct = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(id) {
    var idx;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          idx = products.findIndex(function (p) {
            return String(p['Product ID']) === String(id);
          });
          if (idx !== -1) {
            products[idx].Location = "";
            products[idx]['Stock Location'] = "";
            syncToCloud(products[idx]);
            saveAndRefresh();
          }
        case 2:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _removeProduct.apply(this, arguments);
}
function addProductEAN(_x3) {
  return _addProductEAN.apply(this, arguments);
}
function _addProductEAN() {
  _addProductEAN = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3(id) {
    var idx, newEAN;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          idx = products.findIndex(function (p) {
            return String(p['Product ID']) === String(id);
          });
          if (!(idx === -1)) {
            _context3.next = 3;
            break;
          }
          return _context3.abrupt("return");
        case 3:
          newEAN = prompt("Add new EAN for ".concat(products[idx]['Nimi'], ":"));
          if (newEAN && newEAN.trim()) {
            if (!Array.isArray(products[idx]['EAN13'])) {
              products[idx]['EAN13'] = products[idx]['EAN13'] ? [products[idx]['EAN13']] : [];
            }
            products[idx]['EAN13'].push(newEAN.trim());
            syncToCloud(products[idx]);
            saveAndRefresh();
          }
        case 5:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _addProductEAN.apply(this, arguments);
}
function editProductEAN(_x4) {
  return _editProductEAN.apply(this, arguments);
}
function _editProductEAN() {
  _editProductEAN = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(id) {
    var index,
      idx,
      eans,
      currentEAN,
      newEAN,
      _args4 = arguments;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          index = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : 0;
          idx = products.findIndex(function (p) {
            return String(p['Product ID']) === String(id);
          });
          if (!(idx === -1)) {
            _context4.next = 4;
            break;
          }
          return _context4.abrupt("return");
        case 4:
          eans = Array.isArray(products[idx]['EAN13']) ? products[idx]['EAN13'] : products[idx]['EAN13'] ? [products[idx]['EAN13']] : [];
          if (!(index >= eans.length)) {
            _context4.next = 7;
            break;
          }
          return _context4.abrupt("return");
        case 7:
          currentEAN = eans[index];
          newEAN = prompt("Edit EAN for ".concat(products[idx]['Nimi'], ":"), currentEAN);
          if (newEAN !== null) {
            eans[index] = newEAN.trim();
            products[idx]['EAN13'] = eans;
            syncToCloud(products[idx]);
            saveAndRefresh();
          }
        case 10:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return _editProductEAN.apply(this, arguments);
}
function removeProductEAN(_x5, _x6) {
  return _removeProductEAN.apply(this, arguments);
}
function _removeProductEAN() {
  _removeProductEAN = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5(id, index) {
    var idx, eans;
    return _regeneratorRuntime().wrap(function _callee5$(_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          idx = products.findIndex(function (p) {
            return String(p['Product ID']) === String(id);
          });
          if (!(idx === -1)) {
            _context5.next = 3;
            break;
          }
          return _context5.abrupt("return");
        case 3:
          eans = Array.isArray(products[idx]['EAN13']) ? products[idx]['EAN13'] : products[idx]['EAN13'] ? [products[idx]['EAN13']] : [];
          if (!(index >= eans.length || eans.length <= 1)) {
            _context5.next = 6;
            break;
          }
          return _context5.abrupt("return");
        case 6:
          if (confirm("Remove EAN \"".concat(eans[index], "\" from ").concat(products[idx]['Nimi'], "?"))) {
            eans.splice(index, 1);
            products[idx]['EAN13'] = eans;
            syncToCloud(products[idx]);
            saveAndRefresh();
          }
        case 7:
        case "end":
          return _context5.stop();
      }
    }, _callee5);
  }));
  return _removeProductEAN.apply(this, arguments);
}
function editProductCode(_x7) {
  return _editProductCode.apply(this, arguments);
}
function _editProductCode() {
  _editProductCode = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6(id) {
    var idx, currentCode, newCode;
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          idx = products.findIndex(function (p) {
            return String(p['Product ID']) === String(id);
          });
          if (!(idx === -1)) {
            _context6.next = 3;
            break;
          }
          return _context6.abrupt("return");
        case 3:
          currentCode = products[idx]['Tootekood'] || "";
          newCode = prompt("Edit Product Code for ".concat(products[idx]['Nimi'], ":"), currentCode);
          if (newCode !== null) {
            products[idx]['Tootekood'] = newCode.trim();
            syncToCloud(products[idx]);
            saveAndRefresh();
          }
        case 6:
        case "end":
          return _context6.stop();
      }
    }, _callee6);
  }));
  return _editProductCode.apply(this, arguments);
}
function syncToCloud(_x8) {
  return _syncToCloud.apply(this, arguments);
}
function _syncToCloud() {
  _syncToCloud = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7(product) {
    var eans;
    return _regeneratorRuntime().wrap(function _callee7$(_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          eans = Array.isArray(product['EAN13']) ? product['EAN13'] : product['EAN13'] ? [product['EAN13']] : [];
          _context7.prev = 1;
          _context7.next = 4;
          return fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify({
              productId: product['Product ID'],
              tootekood: product['Tootekood'],
              nimi: product['Nimi'],
              location: product['Location'] || "",
              ean13: JSON.stringify(eans)
            })
          });
        case 4:
          _context7.next = 8;
          break;
        case 6:
          _context7.prev = 6;
          _context7.t0 = _context7["catch"](1);
        case 8:
        case "end":
          return _context7.stop();
      }
    }, _callee7, null, [[1, 6]]);
  }));
  return _syncToCloud.apply(this, arguments);
}
function parseServerEANs(value) {
  if (!value || typeof value !== 'string') return null;
  var trimmed = value.trim();
  if (!trimmed) return null;
  try {
    var parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) {
      var normalized = parsed.map(function (e) {
        return String(e || '').trim();
      }).filter(function (e) {
        return /^[0-9]{8,14}$/.test(e);
      });
      return normalized.length > 0 ? normalized : null;
    }
    if (typeof parsed === 'string' && /^[0-9]{8,14}$/.test(parsed.trim())) {
      return [parsed.trim()];
    }
    return null;
  } catch (e) {
    return /^[0-9]{8,14}$/.test(trimmed) ? [trimmed] : null;
  }
}
function pullFromCloud() {
  return _pullFromCloud.apply(this, arguments);
}
function _pullFromCloud() {
  _pullFromCloud = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
    var silent,
      res,
      data,
      changed,
      _loop,
      i,
      _args9 = arguments;
    return _regeneratorRuntime().wrap(function _callee8$(_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          silent = _args9.length > 0 && _args9[0] !== undefined ? _args9[0] : false;
          _context9.prev = 1;
          _context9.next = 4;
          return fetch(GOOGLE_SCRIPT_URL);
        case 4:
          res = _context9.sent;
          _context9.next = 7;
          return res.json();
        case 7:
          data = _context9.sent;
          changed = false;
          _loop = /*#__PURE__*/_regeneratorRuntime().mark(function _loop(i) {
            var idx, serverLoc, serverEans, localEans, sortedServer, sortedLocal;
            return _regeneratorRuntime().wrap(function _loop$(_context8) {
              while (1) switch (_context8.prev = _context8.next) {
                case 0:
                  idx = products.findIndex(function (p) {
                    return String(p['Product ID']) === String(data[i][0]);
                  });
                  if (idx !== -1) {
                    // Update location only if local is empty and server has value
                    serverLoc = (data[i][3] || "").trim();
                    if (serverLoc && !products[idx].Location) {
                      products[idx].Location = serverLoc;
                      changed = true;
                    }
                    // Update EAN13 only when server provides a valid EAN value/array
                    serverEans = parseServerEANs(data[i][4]);
                    if (serverEans) {
                      localEans = Array.isArray(products[idx]['EAN13']) ? products[idx]['EAN13'] : products[idx]['EAN13'] ? [products[idx]['EAN13']] : [];
                      sortedServer = _toConsumableArray(serverEans).sort();
                      sortedLocal = _toConsumableArray(localEans).sort();
                      if (JSON.stringify(sortedServer) !== JSON.stringify(sortedLocal)) {
                        products[idx]['EAN13'] = serverEans;
                        changed = true;
                      }
                    }
                  }
                case 2:
                case "end":
                  return _context8.stop();
              }
            }, _loop);
          });
          i = 1;
        case 11:
          if (!(i < data.length)) {
            _context9.next = 16;
            break;
          }
          return _context9.delegateYield(_loop(i), "t0", 13);
        case 13:
          i++;
          _context9.next = 11;
          break;
        case 16:
          if (changed) saveAndRefresh();
          _context9.next = 21;
          break;
        case 19:
          _context9.prev = 19;
          _context9.t1 = _context9["catch"](1);
        case 21:
        case "end":
          return _context9.stop();
      }
    }, _callee8, null, [[1, 19]]);
  }));
  return _pullFromCloud.apply(this, arguments);
}
function saveAndRefresh() {
  // Save without _rawRow to reduce localStorage size
  var toSave = products.map(function (p) {
    var _rawRow = p._rawRow,
      rest = _objectWithoutProperties(p, _excluded);
    return rest;
  });
  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(toSave));
  renderDropZone();
  var sInput = document.getElementById('productSearch');
  renderProductList(sInput ? sInput.value : "");
  updateStats();
}
function openSpreadsheetView() {
  var standardView = document.getElementById('standardShelfView');
  var spreadsheetView = document.getElementById('spreadsheetView');
  if (!standardView || !spreadsheetView) return;
  standardView.classList.add('hidden');
  spreadsheetView.classList.remove('hidden');
  renderSpreadsheetView();
}
function closeSpreadsheetView() {
  var standardView = document.getElementById('standardShelfView');
  var spreadsheetView = document.getElementById('spreadsheetView');
  if (!standardView || !spreadsheetView) return;
  spreadsheetView.classList.add('hidden');
  standardView.classList.remove('hidden');
}
function scheduleSpreadsheetRender() {
  if (spreadsheetSearchTimer) {
    clearTimeout(spreadsheetSearchTimer);
  }
  spreadsheetSearchTimer = setTimeout(function () {
    spreadsheetSearchTimer = null;
    renderSpreadsheetView();
  }, 120);
}
function renderSpreadsheetView() {
  var body = document.getElementById('spreadsheetTableBody');
  var title = document.getElementById('spreadsheetViewTitle');
  var subtitle = document.getElementById('spreadsheetViewSubtitle');
  var searchInput = document.getElementById('spreadsheetSearch');
  if (!body || !title || !subtitle) return;
  var searchQuery = searchInput ? normalizeText(searchInput.value) : '';
  var rows = currentRow ? products.filter(function (p) {
    return (p.Location || p['Stock Location'] || '').trim() === currentRow.trim();
  }) : products;
  if (searchQuery) {
    rows = rows.filter(function (product) {
      var id = normalizeText(product['Product ID']);
      var name = normalizeText(product['Nimi']);
      var code = normalizeText(product['Tootekood']);
      var ean = normalizeText(Array.isArray(product['EAN13']) ? product['EAN13'].join(' ') : product['EAN13'] || '');
      var location = normalizeText(product.Location || product['Stock Location'] || '');
      return id.includes(searchQuery) || name.includes(searchQuery) || code.includes(searchQuery) || ean.includes(searchQuery) || location.includes(searchQuery);
    });
  }
  title.innerText = currentRow ? "Excel view \u2014 ".concat(currentRow) : 'Excel view';
  subtitle.innerText = currentRow ? "Editing ".concat(rows.length, " products on shelf ").concat(currentRow) : "Editing ".concat(rows.length, " products");
  var html = rows.map(function (product) {
    var eanValues = Array.isArray(product['EAN13']) ? product['EAN13'] : product['EAN13'] ? [product['EAN13']] : [];
    var eanText = escapeHtml(eanValues.join(', '));
    var shelfText = escapeHtml((product.Location || product['Stock Location'] || '').trim());
    return "\n            <tr data-id=\"".concat(escapeHtml(String(product['Product ID'])), "\" class=\"border-b border-slate-200\">\n                <td class=\"px-3 py-3 align-top text-[11px] text-slate-600\">").concat(escapeHtml(String(product['Product ID'])), "</td>\n                <td class=\"px-3 py-3 align-top text-[11px] text-slate-600\">").concat(escapeHtml(product['Tootekood'] || ''), "</td>\n                <td class=\"px-3 py-3 align-top text-[11px] text-slate-800\">").concat(escapeHtml(product['Nimi'] || ''), "</td>\n                <td class=\"px-3 py-3 align-top text-[11px] text-slate-600\">").concat(eanText, "</td>\n                <td class=\"px-3 py-3 align-top\">\n                    <input class=\"spreadsheet-location-input w-full rounded-xl border border-slate-200 px-3 py-2 text-[11px] text-slate-700\" value=\"").concat(shelfText, "\" />\n                </td>\n            </tr>\n        ");
  }).join('');
  body.innerHTML = html;
}
function saveSpreadsheetChanges() {
  var rows = document.querySelectorAll('#spreadsheetTableBody tr');
  Array.prototype.forEach.call(rows, function (row) {
    var id = row.getAttribute('data-id');
    if (!id) return;
    var locationInput = row.querySelector('.spreadsheet-location-input');
    if (!locationInput) return;
    var newLocation = normalizeShelfName(locationInput.value);
    var idx = products.findIndex(function (p) {
      return String(p['Product ID']) === String(id);
    });
    if (idx === -1) return;
    products[idx].Location = newLocation;
    products[idx]['Stock Location'] = newLocation;
    syncToCloud(products[idx]);
  });
  saveAndRefresh();
  renderSpreadsheetView();
}
function setRow(r) {
  var normalized = normalizeShelfName(r);
  var rInput = document.getElementById('rowInput');
  if (rInput) rInput.value = normalized;
  currentRow = normalized;
  var sInput = document.getElementById('productSearch');
  if (sInput) sInput.value = "";
  updateUIState();
}
function clearSelectedShelf() {
  currentRow = "";
  updateUIState();
}
function createNewShelf() {
  var rInput = document.getElementById('rowInput');
  var defaultValue = rInput ? rInput.value.trim().toUpperCase() : "";
  var name = prompt('Enter new shelf name:', defaultValue) || "";
  var shelfName = name.trim().toUpperCase();
  if (!shelfName) return;
  setRow(shelfName);
}
function updateUIState() {
  var qrEl = document.getElementById("qrcode");
  var nav = document.getElementById('shelf-nav');
  if (!qrEl) return;
  qrEl.innerHTML = "";
  if (currentRow) {
    var fullUrl = "".concat(window.location.origin + window.location.pathname, "?shelf=").concat(encodeURIComponent(currentRow));
    new QRCode(qrEl, {
      text: fullUrl,
      width: 256,
      height: 256
    });
    nav.classList.remove('hidden');
    var navId = document.getElementById('nav-shelf-id');
    if (navId) navId.innerText = currentRow;
  } else {
    if (nav) nav.classList.add('hidden');
  }
  renderProductList("");
  renderDropZone();
}
function renderDropZone() {
  var dz = document.getElementById('dropZone');
  if (!dz) return;
  var active = _toConsumableArray(new Set(products.map(function (p) {
    return normalizeShelfName(p.Location || p['Stock Location'] || '');
  }).filter(function (l) {
    return l !== "";
  })));
  var items = products.filter(function (p) {
    return normalizeShelfName(p.Location || p['Stock Location'] || '') === normalizeShelfName(currentRow || "");
  });
  if (!currentRow) {
    dz.innerHTML = "<div class=\"text-center py-6\"><p class=\"text-[9px] font-bold text-gray-400 mb-6 uppercase tracking-widest underline underline-offset-4\">Aktiivsed Riiulid</p><div class=\"grid grid-cols-1 gap-3\" id=\"shelfBtnContainer\"></div></div>";
    var _container = document.getElementById('shelfBtnContainer');
    active.sort(function (a, b) {
      return a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: 'base'
      });
    }).forEach(function (name) {
      var w = document.createElement('div');
      w.className = "flex gap-2 items-stretch";
      var b = document.createElement('button');
      b.className = "flex-1 bg-white border-2 border-blue-500 text-blue-600 p-4 rounded-2xl text-xs font-black shadow-md text-left truncate";
      b.innerText = name;
      b.onclick = function () {
        return setRow(name);
      };
      var e = document.createElement('button');
      e.className = "bg-gray-100 border-2 border-gray-200 text-gray-400 px-4 rounded-2xl text-xs";
      e.innerText = "✎";
      e.onclick = function (ev) {
        ev.stopPropagation();
        renameShelf(name);
      };
      w.appendChild(b);
      w.appendChild(e);
      _container.appendChild(w);
    });
    return;
  }

  // Create shelf products with multiple EAN support
  var container = document.createElement('div');
  container.className = "space-y-2 text-left";
  items.forEach(function (p) {
    var productDiv = document.createElement('div');
    productDiv.className = "flex flex-col bg-white p-4 border rounded-2xl shadow-sm text-left";
    var headerDiv = document.createElement('div');
    headerDiv.className = "flex justify-between items-center mb-1";
    headerDiv.innerHTML = "<span class=\"font-bold text-slate-400 text-[10px] uppercase\">ID: ".concat(p['Product ID'], "</span><button onclick=\"removeProduct('").concat(p['Product ID'], "')\" class=\"text-red-400 font-bold px-2 text-xl\">\u2715</button>");
    productDiv.appendChild(headerDiv);
    var nameDiv = document.createElement('div');
    nameDiv.className = "font-bold text-slate-800 text-sm leading-tight";
    nameDiv.textContent = p.Nimi;
    productDiv.appendChild(nameDiv);
    var codeDiv = document.createElement('div');
    codeDiv.className = "flex justify-between items-center mt-2 pt-2 border-t border-gray-100";
    codeDiv.innerHTML = "<span class=\"text-[8px] text-gray-500\">Code: ".concat(p['Tootekood'] || 'No Code', "</span><button onclick=\"editProductCode('").concat(p['Product ID'], "')\" class=\"text-blue-600 font-bold text-[8px] hover:underline\">Edit</button>");
    productDiv.appendChild(codeDiv);

    // EAN section for shelf view
    var eanContainer = document.createElement('div');
    eanContainer.className = "mt-1";
    var eanHeader = document.createElement('div');
    eanHeader.className = "flex justify-between items-center";
    eanHeader.innerHTML = "<span class=\"text-[8px] text-gray-500\">EANs:</span><button class=\"text-green-600 font-bold text-[8px] hover:underline\" onclick=\"addProductEAN('".concat(p['Product ID'], "')\">+ Add</button>");
    eanContainer.appendChild(eanHeader);
    var eans = Array.isArray(p['EAN13']) ? p['EAN13'] : p['EAN13'] ? [p['EAN13']] : [];
    if (eans.length === 0) {
      var noEanDiv = document.createElement('div');
      noEanDiv.className = "text-[8px] text-gray-400 italic mt-1";
      noEanDiv.textContent = "No EANs";
      eanContainer.appendChild(noEanDiv);
    } else {
      eans.forEach(function (ean, index) {
        var eanDiv = document.createElement('div');
        eanDiv.className = "flex justify-between items-center mt-1";
        eanDiv.innerHTML = "<span class=\"text-[8px] text-gray-600\">".concat(ean, "</span><div class=\"flex gap-1\"><button class=\"text-blue-600 font-bold text-[8px] hover:underline\" onclick=\"editProductEAN('").concat(p['Product ID'], "', ").concat(index, ")\">Edit</button><button class=\"text-red-600 font-bold text-[8px] hover:underline\" onclick=\"removeProductEAN('").concat(p['Product ID'], "', ").concat(index, ")\">\xD7</button></div>");
        eanContainer.appendChild(eanDiv);
      });
    }
    productDiv.appendChild(eanContainer);
    container.appendChild(productDiv);
  });
  dz.innerHTML = "<div class=\"flex justify-between items-center mb-4 border-b pb-2\"><span class=\"font-black text-slate-700 text-xs italic\">".concat(currentRow, "</span><span class=\"text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full\">").concat(items.length, " items</span></div>");
  dz.appendChild(container);
}
function openBulkModal() {
  var groupId = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
  var group = manifestGroups.find(function (item) {
    return item.id === groupId;
  });
  editingManifestGroupId = group ? group.id : null;
  var active = new Set(products.map(function (p) {
    return normalizeShelfName(p.Location || p['Stock Location'] || '');
  }).filter(Boolean));
  if (group) group.shelves.forEach(function (name) {
    return active.add(name);
  });
  var c = document.getElementById('bulkChecklist');
  c.innerHTML = "";
  selectedShelves.clear();
  _toConsumableArray(active).sort(function (a, b) {
    return a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: 'base'
    });
  }).forEach(function (name) {
    var item = document.createElement('div');
    item.className = "flex items-center p-4 bg-white border-2 border-gray-100 rounded-2xl cursor-pointer transition-all active:scale-[0.98]";
    item.innerHTML = "<div class=\"w-6 h-6 border-2 border-gray-300 rounded-md mr-4 flex items-center justify-center checkbox-box\"></div><span class=\"font-bold text-slate-700 text-xs\">".concat(name, "</span>");
    var setSelected = function setSelected(state) {
      var box = item.querySelector('.checkbox-box');
      if (state) {
        selectedShelves.add(name);
        item.classList.add('checkbox-selected');
        box.innerHTML = "✓";
        box.classList.add('bg-purple-600');
        box.classList.add('border-purple-600');
        box.classList.add('text-white');
      } else {
        selectedShelves.delete(name);
        item.classList.remove('checkbox-selected');
        box.innerHTML = "";
        box.classList.remove('bg-purple-600');
        box.classList.remove('border-purple-600');
        box.classList.remove('text-white');
      }
    };
    item.onclick = function () {
      return setSelected(!selectedShelves.has(name));
    };
    if (group && group.shelves.includes(name)) setSelected(true);
    c.appendChild(item);
  });
  document.getElementById('bulkModalTitle').innerText = group ? 'Edit Manifest Group' : 'Create Manifest Group';
  document.getElementById('manifestGroupName').value = group ? group.name : '';
  document.getElementById('bulkSubmitBtn').innerText = group ? 'Save Group & Download QR' : 'Generate Master QR';
  document.getElementById('bulkModal').classList.remove('hidden');
}
function selectAllShelves(state) {
  Array.prototype.forEach.call(document.querySelectorAll('#bulkChecklist > div'), function (item) {
    var name = item.querySelector('span').innerText;
    if (state !== selectedShelves.has(name)) item.click();
  });
}
function closeBulkModal() {
  document.getElementById('bulkModal').classList.add('hidden');
}
function processBulkSelection() {
  var groupName = document.getElementById('manifestGroupName').value.trim();
  if (!groupName) {
    document.getElementById('manifestGroupName').focus();
    return;
  }
  if (selectedShelves.size === 0) return;
  var shelves = _toConsumableArray(selectedShelves).sort(function (a, b) {
    return a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: 'base'
    });
  });
  var group = manifestGroups.find(function (item) {
    return item.id === editingManifestGroupId;
  });
  if (group) {
    group.name = groupName;
    group.shelves = shelves;
  } else {
    group = {
      id: createManifestGroupId(),
      name: groupName,
      shelves: shelves
    };
    manifestGroups.push(group);
  }
  saveManifestGroups();
  downloadManifestQRCode(group.name, group.shelves);
  closeBulkModal();
}
function getManifestUrl(shelves) {
  return "".concat(window.location.origin + window.location.pathname, "?multi=").concat(encodeURIComponent(shelves.join(',')));
}
function downloadManifestQRCode(groupName, shelves) {
  if (!shelves.length) return;
  var url = getManifestUrl(shelves);
  var temp = document.createElement('div');
  new QRCode(temp, {
    text: url,
    width: 600,
    height: 600
  });
  setTimeout(function () {
    var canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 700;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 600, 700);
    ctx.fillStyle = "black";
    ctx.font = "bold 42px Arial";
    ctx.textAlign = "center";
    ctx.fillText(groupName, 300, 80, 540);
    var qrImage = temp.querySelector('img');
    if (!qrImage) return;
    ctx.drawImage(qrImage, 50, 120, 500, 500);
    var link = document.createElement('a');
    link.download = "".concat(groupName.replace(/[\\/:*?"<>|]/g, '-') || 'Manifest', ".png");
    link.href = canvas.toDataURL();
    link.click();
  }, 500);
}
function openGroupedModal() {
  renderManifestGroups();
  document.getElementById('groupsModal').classList.remove('hidden');
}
function closeGroupedModal() {
  document.getElementById('groupsModal').classList.add('hidden');
}
function renderManifestGroups() {
  var list = document.getElementById('manifestGroupList');
  if (manifestGroups.length === 0) {
    list.innerHTML = '<p class="p-6 text-center text-gray-400 text-sm">No saved groups yet. Scan an older manifest and save it from the manifest view.</p>';
    return;
  }
  list.innerHTML = manifestGroups.map(function (group) {
    return "\n        <section class=\"bg-white border border-gray-200 rounded-xl p-4 text-left\">\n            <div class=\"flex justify-between items-start gap-3\">\n                <div class=\"min-w-0\">\n                    <h3 class=\"font-bold text-sm text-slate-800 break-words\">".concat(escapeHtml(group.name), "</h3>\n                    <p class=\"text-[10px] text-slate-500 mt-1\">").concat(group.shelves.length, " addresses</p>\n                </div>\n                <button type=\"button\" data-group-action=\"delete\" data-group-id=\"").concat(escapeHtml(group.id), "\" class=\"text-red-600 text-xs font-bold px-2 py-1\" aria-label=\"Delete ").concat(escapeHtml(group.name), "\">Delete</button>\n            </div>\n            <p class=\"text-xs text-slate-600 mt-2 break-words\">").concat(group.shelves.map(escapeHtml).join(', '), "</p>\n            <div class=\"flex flex-wrap gap-2 mt-3\">\n                <button type=\"button\" data-group-action=\"open\" data-group-id=\"").concat(escapeHtml(group.id), "\" class=\"bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-bold\">Open</button>\n                <button type=\"button\" data-group-action=\"edit\" data-group-id=\"").concat(escapeHtml(group.id), "\" class=\"bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold\">Add / edit shelves</button>\n                <button type=\"button\" data-group-action=\"download\" data-group-id=\"").concat(escapeHtml(group.id), "\" class=\"bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold\">Download QR</button>\n            </div>\n        </section>\n    ");
  }).join('');
  list.onclick = function (event) {
    var button = event.target;
    while (button && button !== list && !(button.getAttribute && button.getAttribute('data-group-action'))) {
      button = button.parentNode;
    }
    if (!button || button === list) return;
    var action = button.getAttribute('data-group-action');
    var groupId = button.getAttribute('data-group-id');
    var group = manifestGroups.find(function (item) {
      return item.id === groupId;
    });
    if (!group) return;
    if (action === 'open') {
      window.location.href = getManifestUrl(group.shelves);
    } else if (action === 'edit') {
      closeGroupedModal();
      openBulkModal(group.id);
    } else if (action === 'download') {
      downloadManifestQRCode(group.name, group.shelves);
    } else if (action === 'delete' && confirm("Delete manifest group \"".concat(group.name, "\"?"))) {
      manifestGroups = manifestGroups.filter(function (item) {
        return item.id !== group.id;
      });
      saveManifestGroups();
      renderManifestGroups();
    }
  };
}
function saveCurrentManifestGroup(shelves) {
  var defaultName = shelves.length <= 2 ? shelves.join(' + ') : "".concat(shelves[0], " + ").concat(shelves.length - 1, " more");
  var name = prompt('Name this manifest group:', defaultName);
  if (!name || !name.trim()) return;
  manifestGroups.push({
    id: createManifestGroupId(),
    name: name.trim(),
    shelves: _toConsumableArray(new Set(shelves.map(resolveShelfName)))
  });
  saveManifestGroups();
}
function renameShelf(_x9) {
  return _renameShelf.apply(this, arguments);
}
function _renameShelf() {
  _renameShelf = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee9(old) {
    var n, trimmed, oldName;
    return _regeneratorRuntime().wrap(function _callee9$(_context10) {
      while (1) switch (_context10.prev = _context10.next) {
        case 0:
          n = prompt("Rename ".concat(old, ":"), old);
          if (!(!n || n === old)) {
            _context10.next = 3;
            break;
          }
          return _context10.abrupt("return");
        case 3:
          trimmed = n.trim().toUpperCase();
          oldName = normalizeShelfName(old);
          if (!(!trimmed || normalizeShelfName(trimmed) === oldName)) {
            _context10.next = 7;
            break;
          }
          return _context10.abrupt("return");
        case 7:
          products.forEach(function (p) {
            if ((p.Location || "").trim() === old.trim()) {
              p.Location = trimmed;
              syncToCloud(p);
            }
          });
          Object.keys(shelfAliases).forEach(function (alias) {
            if (normalizeShelfName(shelfAliases[alias]) === oldName) shelfAliases[alias] = trimmed;
          });
          shelfAliases[oldName] = trimmed;
          manifestGroups.forEach(function (group) {
            group.shelves = _toConsumableArray(new Set(group.shelves.map(resolveShelfName)));
          });
          saveShelfAliases();
          saveManifestGroups();
          saveAndRefresh();
        case 14:
        case "end":
          return _context10.stop();
      }
    }, _callee9);
  }));
  return _renameShelf.apply(this, arguments);
}
function resetCurrentShelf() {
  if (!currentRow || !confirm("Clear shelf ".concat(currentRow, "?"))) return;
  products.forEach(function (p) {
    if ((p.Location || "").trim() === currentRow.trim()) {
      p.Location = "";
      syncToCloud(p);
    }
  });
  saveAndRefresh();
}
function printQRCode() {
  var canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 420;
  var ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 400, 420);
  ctx.fillStyle = "black";
  ctx.font = "bold 70px Arial";
  ctx.textAlign = "center";
  ctx.fillText(currentRow, 200, 80);
  ctx.drawImage(document.querySelector("#qrcode img"), 40, 100, 320, 320);
  var link = document.createElement('a');
  link.download = "".concat(currentRow, ".png");
  link.href = canvas.toDataURL();
  link.click();
}
function updateStats() {
  var counter = document.getElementById('stats-counter');
  if (counter) counter.innerText = "T: ".concat(products.length.toLocaleString(), " / A: ").concat(products.filter(function (p) {
    return p.Location;
  }).length);
}
function escapeCsv(value) {
  var str = value === null || value === undefined ? '' : String(value);
  return "\"".concat(str.replace(/"/g, '""'), "\"");
}
function ensureSpreadsheetLibrary(callback) {
  if (typeof XLSX !== 'undefined') {
    callback();
    return;
  }
  xlsxLoadCallbacks.push(callback);
  if (xlsxLoadCallbacks.length > 1) return;
  var script = document.createElement('script');
  script.src = 'vendor/xlsx-0.18.5.min.js';
  script.onload = function () {
    var callbacks = xlsxLoadCallbacks;
    xlsxLoadCallbacks = [];
    callbacks.forEach(function (onLoaded) {
      return onLoaded();
    });
  };
  script.onerror = function () {
    xlsxLoadCallbacks = [];
    alert('Export library could not be loaded. Check the connection and try again.');
  };
  document.getElementsByTagName('head')[0].appendChild(script);
}
function exportData() {
  if (products.length === 0) return;
  if (typeof XLSX === 'undefined') {
    ensureSpreadsheetLibrary(exportData);
    return;
  }
  var sample = products[0];
  var headers = sample._rawRow ? Object.keys(sample._rawRow) : ['Product ID', 'Tootekood', 'Nimi', 'EAN13', 'Stock Location', 'Location'];
  var hasOversizedCell = false;
  var rows = products.map(function (p) {
    var rawRow = p._rawRow ? _objectSpread({}, p._rawRow) : {};
    rawRow['Stock Location'] = p.Location || p['Stock Location'] || '';
    rawRow['Location'] = rawRow['Location'] || '';
    return headers.map(function (h) {
      var _rawRow$h;
      var value = (_rawRow$h = rawRow[h]) !== null && _rawRow$h !== void 0 ? _rawRow$h : '';
      if (typeof value === 'string' && value.length > 32767) {
        hasOversizedCell = true;
        return value.slice(0, 32767);
      }
      return value;
    });
  });
  if (hasOversizedCell) alert('Some text was shortened to Excel\'s 32,767-character cell limit in this export.');
  var worksheetData = [headers].concat(_toConsumableArray(rows));
  var worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  var workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  var workbookBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'array'
  });
  var blob = new Blob([workbookBuffer], {
    type: 'application/octet-stream'
  });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = "adress_new_export.xlsx";
  a.click();
}
function enterManifestMode(shelfList) {
  shelfList = _toConsumableArray(new Set(shelfList.map(resolveShelfName)));
  document.getElementById('inputPanel').style.display = "none";
  document.getElementById('standardShelfView').style.display = "none";
  document.getElementById('bulkBtnHeader').style.display = "none";
  document.getElementById('clearBtn').style.display = "none";
  var nav = document.getElementById('shelf-nav');
  nav.classList.remove('hidden');
  document.getElementById('nav-shelf-id').innerText = "Manifest View";
  var mainArea = document.getElementById('mainDisplayArea');
  var search = document.createElement('input');
  search.type = 'search';
  search.autocomplete = 'off';
  search.placeholder = 'Search products by name or EAN...';
  search.setAttribute('aria-label', 'Search products by name or EAN');
  search.className = 'min-w-0 flex-1 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm';
  var toolbar = document.createElement('div');
  toolbar.className = 'flex gap-2 items-center';
  var saveGroupButton = document.createElement('button');
  saveGroupButton.type = 'button';
  saveGroupButton.className = 'shrink-0 bg-slate-800 text-white px-3 py-3 rounded-xl text-xs font-bold';
  saveGroupButton.innerText = 'Save group';
  saveGroupButton.onclick = function () {
    return saveCurrentManifestGroup(shelfList);
  };
  toolbar.append(search, saveGroupButton);
  var container = document.createElement('div');
  container.className = "space-y-4 pb-20";
  var renderManifest = function renderManifest() {
    var query = normalizeText(search.value);
    var matchingShelves = shelfList.map(function (name) {
      var shelfItems = products.filter(function (product) {
        if ((product.Location || '').trim() !== name.trim()) return false;
        if (!query) return true;
        var eans = Array.isArray(product.EAN13) ? product.EAN13 : product.EAN13 ? [product.EAN13] : [];
        return normalizeText(product.Nimi || '').includes(query) || eans.some(function (ean) {
          return normalizeText(ean).includes(query);
        });
      });
      return {
        name: name,
        shelfItems: shelfItems
      };
    }).filter(function (shelf) {
      return !query || shelf.shelfItems.length > 0;
    });
    if (matchingShelves.every(function (shelf) {
      return shelf.shelfItems.length === 0;
    })) {
      container.innerHTML = '<p class="p-6 text-center text-gray-400 text-sm">No products match your search.</p>';
      return;
    }
    container.innerHTML = matchingShelves.map(function (_ref) {
      var name = _ref.name,
        shelfItems = _ref.shelfItems;
      var itemMarkup = shelfItems.map(function (product) {
        var eans = Array.isArray(product.EAN13) ? product.EAN13 : product.EAN13 ? [product.EAN13] : [];
        var eanMarkup = eans.length ? "<div class=\"mt-1 text-xs text-slate-500\">EAN: ".concat(eans.map(escapeHtml).join(', '), "</div>") : '';
        return "<div class=\"p-4 border-b last:border-0 text-left\"><div class=\"font-bold text-[10px] text-slate-400 uppercase mb-1\">ID: ".concat(escapeHtml(product['Product ID']), "</div><div class=\"font-bold text-slate-800 text-sm\">").concat(escapeHtml(product.Nimi || ''), "</div>").concat(eanMarkup, "</div>");
      }).join('');
      var emptyMessage = query ? '' : '<p class="p-4 text-center text-gray-300 text-xs italic">Empty</p>';
      return "<section class=\"bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden text-left\"><div class=\"bg-slate-800 text-white p-3 font-black uppercase italic text-xs flex justify-between items-center gap-3\"><span>".concat(escapeHtml(name), "</span><div class=\"flex items-center gap-3\"><span class=\"opacity-50\">").concat(shelfItems.length, " items</span><button type=\"button\" data-edit-shelf=\"").concat(escapeHtml(name), "\" class=\"bg-white/10 hover:bg-white/20 px-3 py-1 rounded font-bold normal-case\" aria-label=\"Edit shelf ").concat(escapeHtml(name), "\">Edit</button></div></div><div class=\"p-1\">").concat(itemMarkup || emptyMessage, "</div></section>");
    }).join('');
    Array.prototype.forEach.call(container.querySelectorAll('[data-edit-shelf]'), function (button) {
      button.addEventListener('click', function () {
        var shelfName = button.getAttribute('data-edit-shelf');
        window.location.href = "".concat(window.location.origin + window.location.pathname, "?shelf=").concat(encodeURIComponent(shelfName));
      });
    });
  };
  search.addEventListener('input', renderManifest);
  mainArea.appendChild(toolbar);
  mainArea.appendChild(container);
  renderManifest();
}