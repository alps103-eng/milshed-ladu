// app.js

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzn4EvvzN99et-k-N0gqaBuN1-82SDGHwc7l7P6zd9YHqZcFhkg5tkbkO557c6GcSlnBg/exec";
const LOCALSTORAGE_KEY = 'milshed_inventory_updates_adress_new';
const MANIFEST_GROUPS_KEY = 'milshed_manifest_groups_v1';
const SHELF_ALIASES_KEY = 'milshed_shelf_aliases_v1';

let products = [];
let currentRow = "";
let selectedShelves = new Set();
let spreadsheetSearchTimer = null;
let manifestGroups = [];
let shelfAliases = {};
let editingManifestGroupId = null;
let xlsxLoadCallbacks = [];

const escapeHtml = (str) => {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

const normalizeText = (str) => {
    const text = String(str);
    const normalized = typeof text.normalize === 'function' ? text.normalize("NFD") : text;
    return normalized.replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
};

const normalizeShelfName = (value) => {
    return String(value || '').trim().toUpperCase();
};

const readLocalJson = (key, fallback) => {
    try {
        const stored = localStorage.getItem(key);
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
    let resolved = normalizeShelfName(name);
    const visited = new Set();
    while (shelfAliases[resolved] && !visited.has(resolved)) {
        visited.add(resolved);
        resolved = normalizeShelfName(shelfAliases[resolved]);
    }
    return resolved;
}

function createManifestGroupId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getQueryParameter(name) {
    const query = window.location.search.replace(/^\?/, '').split('&');
    for (let i = 0; i < query.length; i++) {
        const pair = query[i].split('=');
        if (decodeURIComponent(pair[0].replace(/\+/g, ' ')) === name) {
            return decodeURIComponent((pair.slice(1).join('=') || '').replace(/\+/g, ' '));
        }
    }
    return null;
}

window.onload = () => {
    const saved = localStorage.getItem(LOCALSTORAGE_KEY);
    if (saved) {
        products = JSON.parse(saved);
        // Add _rawRow from productData for export functionality
        if (typeof productData !== 'undefined') {
            products.forEach(p => {
                const original = productData.find(op => op['Product ID'] === p['Product ID']);
                if (original && original._rawRow) p._rawRow = original._rawRow;
            });
        }
    } else {
        products = (typeof productData !== 'undefined' ? productData : []);
    }

    // Migrate single EAN13 to array format and normalize shelf locations
    products.forEach(p => {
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

    const storedGroups = readLocalJson(MANIFEST_GROUPS_KEY, []);
    manifestGroups = Array.isArray(storedGroups) ? storedGroups
        .filter(group => group && typeof group.name === 'string' && Array.isArray(group.shelves))
        .map(group => ({
            id: String(group.id || createManifestGroupId()),
            name: group.name.trim(),
            shelves: [...new Set(group.shelves.map(normalizeShelfName).filter(Boolean))]
        })) : [];
    const storedAliases = readLocalJson(SHELF_ALIASES_KEY, {});
    shelfAliases = {};
    if (storedAliases && typeof storedAliases === 'object' && !Array.isArray(storedAliases)) {
        Object.keys(storedAliases).forEach(oldName => {
            const normalizedOldName = normalizeShelfName(oldName);
            const normalizedNewName = normalizeShelfName(storedAliases[oldName]);
            if (normalizedOldName && normalizedNewName) shelfAliases[normalizedOldName] = normalizedNewName;
        });
    }

    updateStats();
    renderProductList("");
    renderDropZone();

    const shelfFromUrl = getQueryParameter('shelf');
    const multiFromUrl = getQueryParameter('multi');

    if (multiFromUrl) {
        enterManifestMode(multiFromUrl.split(',').map(s => decodeURIComponent(s)));
    } else if (shelfFromUrl) {
        setRow(decodeURIComponent(shelfFromUrl));
    }

    setInterval(() => { pullFromCloud(true); }, 30000);

    setupSplitter();

    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderProductList(e.target.value);
        });
    }
};

function toggleSearchPanel() {
    const panel = document.getElementById('inputPanel');
    const header = document.querySelector('.sticky-search');
    if (!panel || !header) return;

    panel.classList.toggle('collapsed');
    header.classList.toggle('collapsed');

    const btn = document.getElementById('toggleSearchBtn');
    const isCollapsed = panel.classList.contains('collapsed');
    if (isCollapsed) {
        btn.innerText = '▼';
        btn.title = 'Expand search/products';
    } else {
        btn.innerText = '▲';
        btn.title = 'Collapse search/products';
    }
}

function setupSplitter() {
    const splitter = document.getElementById('splitter');
    const leftPanel = document.getElementById('inputPanel');
    const rightPanel = document.querySelector('.shelf-panel');
    if (!splitter || !leftPanel || !rightPanel) return;

    let isDragging = false;
    let rafId = null;
    let pendingX = 0;

    const setSplitterWidth = (clientX) => {
        const container = leftPanel.parentElement;
        if (!container) return;
        const bounds = container.getBoundingClientRect();
        let newWidth = clientX - bounds.left;
        newWidth = Math.max(220, Math.min(newWidth, Math.max(bounds.width * 0.7, 380)));
        leftPanel.style.width = `${newWidth}px`;
        leftPanel.style.flex = '0 0 auto';
        rightPanel.style.flex = '1 1 auto';
    };

    const startDrag = () => {
        isDragging = true;
        document.body.style.cursor = 'col-resize';
        leftPanel.style.transition = 'none';
        rightPanel.style.transition = 'none';
    };

    const stopDrag = () => {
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

    const scheduleMove = (clientX) => {
        pendingX = clientX;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            setSplitterWidth(pendingX);
            rafId = null;
        });
    };

    splitter.addEventListener('mousedown', (e) => {
        startDrag();
        e.preventDefault();
    });

    document.addEventListener('mouseup', stopDrag);
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        scheduleMove(e.clientX);
    });

    // support touch
    splitter.addEventListener('touchstart', (e) => {
        startDrag();
        e.preventDefault();
    });
    document.addEventListener('touchend', stopDrag);
    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const touch = e.touches[0];
        scheduleMove(touch.clientX);
    }, { passive: false });
}

function renderProductList(query = "") {
    const listEl = document.getElementById('productList');
    if (!listEl) return;

    listEl.innerHTML = "";
    const cleanQuery = normalizeText(query);

    const filtered = products.filter(p => {
        if (!cleanQuery) return true;
        const id = normalizeText(p['Product ID']);
        const name = normalizeText(p['Nimi']);
        const ean = Array.isArray(p['EAN13']) ? p['EAN13'].map(e => normalizeText(e)).join(' ') : normalizeText(p['EAN13'] || '');
        const code = normalizeText(p['Tootekood']);
        return id.includes(cleanQuery) || name.includes(cleanQuery) || ean.includes(cleanQuery) || code.includes(cleanQuery);
    });

    if (currentRow) {
        filtered.sort((a,b) => {
            const aIs = (a.Location || "").trim().toUpperCase() === currentRow.toUpperCase();
            const bIs = (b.Location || "").trim().toUpperCase() === currentRow.toUpperCase();
            if (aIs && !bIs) return -1;
            if (!aIs && bIs) return 1;
            return 0;
        });
    }

    filtered.slice(0, 50).forEach(p => {
        const productLoc = (p.Location || "").trim().toUpperCase();
        const isAssigned = productLoc !== "";
        const isCurrentShelf = currentRow && productLoc === currentRow.toUpperCase();
        const div = document.createElement('div');
        div.className = `product-card p-3 rounded-xl border shadow-sm ${isCurrentShelf ? 'product-highlight border-amber-300' : (isAssigned ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100')}`;

        const contentDiv = document.createElement('div');
        contentDiv.className = "cursor-pointer";
        contentDiv.onclick = () => handleProductClick(p);
        contentDiv.innerHTML = `
            <div class="flex justify-between text-[9px] mb-1 uppercase font-bold text-left">
                <span class="text-gray-400">ID: ${p['Product ID']}</span>
                ${isAssigned ? `<span class="bg-blue-600 text-white px-2 rounded-full">${p.Location}</span>` : ''}
            </div>
            <div class="text-xs font-bold text-gray-800 leading-tight text-left">${p['Nimi']}</div>
        `;
        div.appendChild(contentDiv);

        const codeDiv = document.createElement('div');
        codeDiv.className = "flex justify-between items-center mt-2 pt-2 border-t border-gray-200";
        codeDiv.innerHTML = `<span class="text-[8px] text-gray-500">Code: ${p['Tootekood'] || 'None'}</span><button class="text-blue-600 font-bold text-[8px] hover:underline">Edit</button>`;
        codeDiv.querySelector('button').onclick = (e) => { e.stopPropagation(); editProductCode(p['Product ID']); };
        div.appendChild(codeDiv);

        // EAN section with multiple EANs support
        const eanContainer = document.createElement('div');
        eanContainer.className = "mt-1";

        const eanHeader = document.createElement('div');
        eanHeader.className = "flex justify-between items-center";
        eanHeader.innerHTML = `<span class="text-[8px] text-gray-500">EANs:</span><button class="text-green-600 font-bold text-[8px] hover:underline" onclick="event.stopPropagation(); addProductEAN('${p['Product ID']}')">+ Add</button>`;
        eanContainer.appendChild(eanHeader);

        const eans = Array.isArray(p['EAN13']) ? p['EAN13'] : (p['EAN13'] ? [p['EAN13']] : []);
        if (eans.length === 0) {
            const noEanDiv = document.createElement('div');
            noEanDiv.className = "text-[8px] text-gray-400 italic mt-1";
            noEanDiv.textContent = "No EANs";
            eanContainer.appendChild(noEanDiv);
        } else {
            eans.forEach((ean, index) => {
                const eanDiv = document.createElement('div');
                eanDiv.className = "flex justify-between items-center mt-1";
                eanDiv.innerHTML = `<span class="text-[8px] text-gray-600">${ean}</span><div class="flex gap-1"><button class="text-blue-600 font-bold text-[8px] hover:underline" onclick="event.stopPropagation(); editProductEAN('${p['Product ID']}', ${index})">Edit</button><button class="text-red-600 font-bold text-[8px] hover:underline" onclick="event.stopPropagation(); removeProductEAN('${p['Product ID']}', ${index})">×</button></div>`;
                eanContainer.appendChild(eanDiv);
            });
        }

        div.appendChild(eanContainer);

        listEl.appendChild(div);
    });

    if (filtered.length === 0) {
        const msg = (currentRow && !isGlobalSearch) ? `Riiulil "${currentRow}" pole vastet. (Vajuta 🌐 otsimiseks)` : "Tulemusi ei leitud.";
        listEl.innerHTML = `<div class="text-center py-10 text-gray-400 text-xs italic">${msg}</div>`;
    }
}

function handleProductClick(product) {
    if (currentRow) {
        assignProduct(product['Product ID']);
    } else {
        if (product.Location && product.Location.trim() !== "") {
            setRow(product.Location.trim());
        } else {
            alert(`Toode "${product['Nimi']}" pole määratud.`);
        }
    }
}

async function assignProduct(id) {
    if (!currentRow) return;
    const shelfName = normalizeShelfName(currentRow);
    const idx = products.findIndex(p => String(p['Product ID']) === String(id));
    if (idx !== -1) {
        products[idx].Location = shelfName;
        products[idx]['Stock Location'] = shelfName;
        syncToCloud(products[idx]);
        saveAndRefresh();
    }
}

async function removeProduct(id) {
    const idx = products.findIndex(p => String(p['Product ID']) === String(id));
    if (idx !== -1) {
        products[idx].Location = "";
        products[idx]['Stock Location'] = "";
        syncToCloud(products[idx]);
        saveAndRefresh();
    }
}

async function addProductEAN(id) {
    const idx = products.findIndex(p => String(p['Product ID']) === String(id));
    if (idx === -1) return;

    const newEAN = prompt(`Add new EAN for ${products[idx]['Nimi']}:`);
    if (newEAN && newEAN.trim()) {
        if (!Array.isArray(products[idx]['EAN13'])) {
            products[idx]['EAN13'] = products[idx]['EAN13'] ? [products[idx]['EAN13']] : [];
        }
        products[idx]['EAN13'].push(newEAN.trim());
        syncToCloud(products[idx]);
        saveAndRefresh();
    }
}

async function editProductEAN(id, index = 0) {
    const idx = products.findIndex(p => String(p['Product ID']) === String(id));
    if (idx === -1) return;

    const eans = Array.isArray(products[idx]['EAN13']) ? products[idx]['EAN13'] : (products[idx]['EAN13'] ? [products[idx]['EAN13']] : []);
    if (index >= eans.length) return;

    const currentEAN = eans[index];
    const newEAN = prompt(`Edit EAN for ${products[idx]['Nimi']}:`, currentEAN);
    if (newEAN !== null) {
        eans[index] = newEAN.trim();
        products[idx]['EAN13'] = eans;
        syncToCloud(products[idx]);
        saveAndRefresh();
    }
}

async function removeProductEAN(id, index) {
    const idx = products.findIndex(p => String(p['Product ID']) === String(id));
    if (idx === -1) return;

    const eans = Array.isArray(products[idx]['EAN13']) ? products[idx]['EAN13'] : (products[idx]['EAN13'] ? [products[idx]['EAN13']] : []);
    if (index >= eans.length || eans.length <= 1) return;

    if (confirm(`Remove EAN "${eans[index]}" from ${products[idx]['Nimi']}?`)) {
        eans.splice(index, 1);
        products[idx]['EAN13'] = eans;
        syncToCloud(products[idx]);
        saveAndRefresh();
    }
}

async function editProductCode(id) {
    const idx = products.findIndex(p => String(p['Product ID']) === String(id));
    if (idx === -1) return;
    const currentCode = products[idx]['Tootekood'] || "";
    const newCode = prompt(`Edit Product Code for ${products[idx]['Nimi']}:`, currentCode);
    if (newCode !== null) {
        products[idx]['Tootekood'] = newCode.trim();
        syncToCloud(products[idx]);
        saveAndRefresh();
    }
}

async function syncToCloud(product) {
    const eans = Array.isArray(product['EAN13']) ? product['EAN13'] : (product['EAN13'] ? [product['EAN13']] : []);
    try { await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify({ productId: product['Product ID'], tootekood: product['Tootekood'], nimi: product['Nimi'], location: product['Location'] || "", ean13: JSON.stringify(eans) }) }); } catch (e) {}
}

function parseServerEANs(value) {
    if (!value || typeof value !== 'string') return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
            const normalized = parsed.map(e => String(e || '').trim()).filter(e => /^[0-9]{8,14}$/.test(e));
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

async function pullFromCloud(silent = false) {
    try {
        const res = await fetch(GOOGLE_SCRIPT_URL);
        const data = await res.json();
        let changed = false;
        for (let i = 1; i < data.length; i++) {
            const idx = products.findIndex(p => String(p['Product ID']) === String(data[i][0]));
            if (idx !== -1) {
                // Update location only if local is empty and server has value
                const serverLoc = (data[i][3] || "").trim();
                if (serverLoc && !products[idx].Location) {
                    products[idx].Location = serverLoc;
                    changed = true;
                }
                // Update EAN13 only when server provides a valid EAN value/array
                const serverEans = parseServerEANs(data[i][4]);
                if (serverEans) {
                    const localEans = Array.isArray(products[idx]['EAN13']) ? products[idx]['EAN13'] : (products[idx]['EAN13'] ? [products[idx]['EAN13']] : []);
                    const sortedServer = [...serverEans].sort();
                    const sortedLocal = [...localEans].sort();
                    if (JSON.stringify(sortedServer) !== JSON.stringify(sortedLocal)) {
                        products[idx]['EAN13'] = serverEans;
                        changed = true;
                    }
                }
            }
        }
        if (changed) saveAndRefresh();
    } catch (e) {}
}

function saveAndRefresh() {
    // Save without _rawRow to reduce localStorage size
    const toSave = products.map(p => {
        const { _rawRow, ...rest } = p;
        return rest;
    });
    localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(toSave));
    renderDropZone();
    const sInput = document.getElementById('productSearch');
    renderProductList(sInput ? sInput.value : "");
    updateStats();
}

function openSpreadsheetView() {
    const standardView = document.getElementById('standardShelfView');
    const spreadsheetView = document.getElementById('spreadsheetView');
    if (!standardView || !spreadsheetView) return;
    standardView.classList.add('hidden');
    spreadsheetView.classList.remove('hidden');
    renderSpreadsheetView();
}

function closeSpreadsheetView() {
    const standardView = document.getElementById('standardShelfView');
    const spreadsheetView = document.getElementById('spreadsheetView');
    if (!standardView || !spreadsheetView) return;
    spreadsheetView.classList.add('hidden');
    standardView.classList.remove('hidden');
}

function scheduleSpreadsheetRender() {
    if (spreadsheetSearchTimer) {
        clearTimeout(spreadsheetSearchTimer);
    }
    spreadsheetSearchTimer = setTimeout(() => {
        spreadsheetSearchTimer = null;
        renderSpreadsheetView();
    }, 120);
}

function renderSpreadsheetView() {
    const body = document.getElementById('spreadsheetTableBody');
    const title = document.getElementById('spreadsheetViewTitle');
    const subtitle = document.getElementById('spreadsheetViewSubtitle');
    const searchInput = document.getElementById('spreadsheetSearch');
    if (!body || !title || !subtitle) return;

    const searchQuery = searchInput ? normalizeText(searchInput.value) : '';
    let rows = currentRow ? products.filter(p => ((p.Location || p['Stock Location'] || '').trim() === currentRow.trim())) : products;
    if (searchQuery) {
        rows = rows.filter(product => {
            const id = normalizeText(product['Product ID']);
            const name = normalizeText(product['Nimi']);
            const code = normalizeText(product['Tootekood']);
            const ean = normalizeText(Array.isArray(product['EAN13']) ? product['EAN13'].join(' ') : (product['EAN13'] || ''));
            const location = normalizeText((product.Location || product['Stock Location'] || ''));
            return id.includes(searchQuery) || name.includes(searchQuery) || code.includes(searchQuery) || ean.includes(searchQuery) || location.includes(searchQuery);
        });
    }
    title.innerText = currentRow ? `Excel view — ${currentRow}` : 'Excel view';
    subtitle.innerText = currentRow ? `Editing ${rows.length} products on shelf ${currentRow}` : `Editing ${rows.length} products`;

    const html = rows.map(product => {
        const eanValues = Array.isArray(product['EAN13']) ? product['EAN13'] : (product['EAN13'] ? [product['EAN13']] : []);
        const eanText = escapeHtml(eanValues.join(', '));
        const shelfText = escapeHtml((product.Location || product['Stock Location'] || '').trim());
        return `
            <tr data-id="${escapeHtml(String(product['Product ID']))}" class="border-b border-slate-200">
                <td class="px-3 py-3 align-top text-[11px] text-slate-600">${escapeHtml(String(product['Product ID']))}</td>
                <td class="px-3 py-3 align-top text-[11px] text-slate-600">${escapeHtml(product['Tootekood'] || '')}</td>
                <td class="px-3 py-3 align-top text-[11px] text-slate-800">${escapeHtml(product['Nimi'] || '')}</td>
                <td class="px-3 py-3 align-top text-[11px] text-slate-600">${eanText}</td>
                <td class="px-3 py-3 align-top">
                    <input class="spreadsheet-location-input w-full rounded-xl border border-slate-200 px-3 py-2 text-[11px] text-slate-700" value="${shelfText}" />
                </td>
            </tr>
        `;
    }).join('');
    body.innerHTML = html;
}

function saveSpreadsheetChanges() {
    const rows = document.querySelectorAll('#spreadsheetTableBody tr');
    Array.prototype.forEach.call(rows, row => {
        const id = row.getAttribute('data-id');
        if (!id) return;
        const locationInput = row.querySelector('.spreadsheet-location-input');
        if (!locationInput) return;
        const newLocation = normalizeShelfName(locationInput.value);

        const idx = products.findIndex(p => String(p['Product ID']) === String(id));
        if (idx === -1) return;
        products[idx].Location = newLocation;
        products[idx]['Stock Location'] = newLocation;
        syncToCloud(products[idx]);
    });
    saveAndRefresh();
    renderSpreadsheetView();
}

function setRow(r) {
    const normalized = normalizeShelfName(r);
    const rInput = document.getElementById('rowInput');
    if (rInput) rInput.value = normalized;
    currentRow = normalized;
    const sInput = document.getElementById('productSearch');
    if (sInput) sInput.value = "";
    updateUIState();
}

function clearSelectedShelf() {
    currentRow = "";
    updateUIState();
}

function createNewShelf() {
    const rInput = document.getElementById('rowInput');
    const defaultValue = rInput ? rInput.value.trim().toUpperCase() : "";
    const name = prompt('Enter new shelf name:', defaultValue) || "";
    const shelfName = name.trim().toUpperCase();
    if (!shelfName) return;
    setRow(shelfName);
}

function updateUIState() {
    const qrEl = document.getElementById("qrcode");
    const nav = document.getElementById('shelf-nav');
    if(!qrEl) return;
    qrEl.innerHTML = "";
    if (currentRow) {
        const fullUrl = `${window.location.origin + window.location.pathname}?shelf=${encodeURIComponent(currentRow)}`;
        new QRCode(qrEl, { text: fullUrl, width: 256, height: 256 });
        nav.classList.remove('hidden');
        const navId = document.getElementById('nav-shelf-id');
        if(navId) navId.innerText = currentRow;
    } else { if(nav) nav.classList.add('hidden'); }
    renderProductList("");
    renderDropZone();
}

function renderDropZone() {
    const dz = document.getElementById('dropZone');
    if (!dz) return;
    const active = [...new Set(products.map(p => normalizeShelfName(p.Location || p['Stock Location'] || '')).filter(l => l !== ""))];
    const items = products.filter(p => normalizeShelfName(p.Location || p['Stock Location'] || '') === normalizeShelfName(currentRow || ""));
    if (!currentRow) {
        dz.innerHTML = `<div class="text-center py-6"><p class="text-[9px] font-bold text-gray-400 mb-6 uppercase tracking-widest underline underline-offset-4">Aktiivsed Riiulid</p><div class="grid grid-cols-1 gap-3" id="shelfBtnContainer"></div></div>`;
        const container = document.getElementById('shelfBtnContainer');
        active.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })).forEach(name => {
            const w = document.createElement('div'); w.className = "flex gap-2 items-stretch";
            const b = document.createElement('button'); b.className = "flex-1 bg-white border-2 border-blue-500 text-blue-600 p-4 rounded-2xl text-xs font-black shadow-md text-left truncate"; b.innerText = name; b.onclick = () => setRow(name);
            const e = document.createElement('button'); e.className = "bg-gray-100 border-2 border-gray-200 text-gray-400 px-4 rounded-2xl text-xs"; e.innerText = "✎"; e.onclick = (ev) => { ev.stopPropagation(); renameShelf(name); };
            w.appendChild(b); w.appendChild(e); container.appendChild(w);
        });
        return;
    }

    // Create shelf products with multiple EAN support
    const container = document.createElement('div');
    container.className = "space-y-2 text-left";

    items.forEach(p => {
        const productDiv = document.createElement('div');
        productDiv.className = "flex flex-col bg-white p-4 border rounded-2xl shadow-sm text-left";

        const headerDiv = document.createElement('div');
        headerDiv.className = "flex justify-between items-center mb-1";
        headerDiv.innerHTML = `<span class="font-bold text-slate-400 text-[10px] uppercase">ID: ${p['Product ID']}</span><button onclick="removeProduct('${p['Product ID']}')" class="text-red-400 font-bold px-2 text-xl">✕</button>`;
        productDiv.appendChild(headerDiv);

        const nameDiv = document.createElement('div');
        nameDiv.className = "font-bold text-slate-800 text-sm leading-tight";
        nameDiv.textContent = p.Nimi;
        productDiv.appendChild(nameDiv);

        const codeDiv = document.createElement('div');
        codeDiv.className = "flex justify-between items-center mt-2 pt-2 border-t border-gray-100";
        codeDiv.innerHTML = `<span class="text-[8px] text-gray-500">Code: ${p['Tootekood'] || 'No Code'}</span><button onclick="editProductCode('${p['Product ID']}')" class="text-blue-600 font-bold text-[8px] hover:underline">Edit</button>`;
        productDiv.appendChild(codeDiv);

        // EAN section for shelf view
        const eanContainer = document.createElement('div');
        eanContainer.className = "mt-1";

        const eanHeader = document.createElement('div');
        eanHeader.className = "flex justify-between items-center";
        eanHeader.innerHTML = `<span class="text-[8px] text-gray-500">EANs:</span><button class="text-green-600 font-bold text-[8px] hover:underline" onclick="addProductEAN('${p['Product ID']}')">+ Add</button>`;
        eanContainer.appendChild(eanHeader);

        const eans = Array.isArray(p['EAN13']) ? p['EAN13'] : (p['EAN13'] ? [p['EAN13']] : []);
        if (eans.length === 0) {
            const noEanDiv = document.createElement('div');
            noEanDiv.className = "text-[8px] text-gray-400 italic mt-1";
            noEanDiv.textContent = "No EANs";
            eanContainer.appendChild(noEanDiv);
        } else {
            eans.forEach((ean, index) => {
                const eanDiv = document.createElement('div');
                eanDiv.className = "flex justify-between items-center mt-1";
                eanDiv.innerHTML = `<span class="text-[8px] text-gray-600">${ean}</span><div class="flex gap-1"><button class="text-blue-600 font-bold text-[8px] hover:underline" onclick="editProductEAN('${p['Product ID']}', ${index})">Edit</button><button class="text-red-600 font-bold text-[8px] hover:underline" onclick="removeProductEAN('${p['Product ID']}', ${index})">×</button></div>`;
                eanContainer.appendChild(eanDiv);
            });
        }

        productDiv.appendChild(eanContainer);
        container.appendChild(productDiv);
    });

    dz.innerHTML = `<div class="flex justify-between items-center mb-4 border-b pb-2"><span class="font-black text-slate-700 text-xs italic">${currentRow}</span><span class="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">${items.length} items</span></div>`;
    dz.appendChild(container);
}

function openBulkModal(groupId = null) {
    const group = manifestGroups.find(item => item.id === groupId);
    editingManifestGroupId = group ? group.id : null;
    const active = new Set(products.map(p => normalizeShelfName(p.Location || p['Stock Location'] || '')).filter(Boolean));
    if (group) group.shelves.forEach(name => active.add(name));
    const c = document.getElementById('bulkChecklist');
    c.innerHTML = ""; selectedShelves.clear();
    [...active].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })).forEach(name => {
        const item = document.createElement('div'); item.className = "flex items-center p-4 bg-white border-2 border-gray-100 rounded-2xl cursor-pointer transition-all active:scale-[0.98]";
        item.innerHTML = `<div class="w-6 h-6 border-2 border-gray-300 rounded-md mr-4 flex items-center justify-center checkbox-box"></div><span class="font-bold text-slate-700 text-xs">${name}</span>`;
        const setSelected = state => {
            const box = item.querySelector('.checkbox-box');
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
        item.onclick = () => setSelected(!selectedShelves.has(name));
        if (group && group.shelves.includes(name)) setSelected(true);
        c.appendChild(item);
    });
    document.getElementById('bulkModalTitle').innerText = group ? 'Edit Manifest Group' : 'Create Manifest Group';
    document.getElementById('manifestGroupName').value = group ? group.name : '';
    document.getElementById('bulkSubmitBtn').innerText = group ? 'Save Group & Download QR' : 'Generate Master QR';
    document.getElementById('bulkModal').classList.remove('hidden');
}
function selectAllShelves(state) {
    Array.prototype.forEach.call(document.querySelectorAll('#bulkChecklist > div'), item => {
        const name = item.querySelector('span').innerText;
        if (state !== selectedShelves.has(name)) item.click();
    });
}
function closeBulkModal() { document.getElementById('bulkModal').classList.add('hidden'); }
function processBulkSelection() {
    const groupName = document.getElementById('manifestGroupName').value.trim();
    if (!groupName) {
        document.getElementById('manifestGroupName').focus();
        return;
    }
    if (selectedShelves.size === 0) return;
    const shelves = [...selectedShelves].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
    let group = manifestGroups.find(item => item.id === editingManifestGroupId);
    if (group) {
        group.name = groupName;
        group.shelves = shelves;
    } else {
        group = { id: createManifestGroupId(), name: groupName, shelves };
        manifestGroups.push(group);
    }
    saveManifestGroups();
    downloadManifestQRCode(group.name, group.shelves);
    closeBulkModal();
}

function getManifestUrl(shelves) {
    return `${window.location.origin + window.location.pathname}?multi=${encodeURIComponent(shelves.join(','))}`;
}

function downloadManifestQRCode(groupName, shelves) {
    if (!shelves.length) return;
    const url = getManifestUrl(shelves);
    const temp = document.createElement('div');
    new QRCode(temp, { text: url, width: 600, height: 600 });
    setTimeout(() => {
        const canvas = document.createElement("canvas"); canvas.width = 600; canvas.height = 700;
        const ctx = canvas.getContext("2d"); ctx.fillStyle = "white"; ctx.fillRect(0, 0, 600, 700);
        ctx.fillStyle = "black"; ctx.font = "bold 42px Arial"; ctx.textAlign = "center";
        ctx.fillText(groupName, 300, 80, 540);
        const qrImage = temp.querySelector('img');
        if (!qrImage) return;
        ctx.drawImage(qrImage, 50, 120, 500, 500);
        const link = document.createElement('a');
        link.download = `${groupName.replace(/[\\/:*?"<>|]/g, '-') || 'Manifest'}.png`;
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
    const list = document.getElementById('manifestGroupList');
    if (manifestGroups.length === 0) {
        list.innerHTML = '<p class="p-6 text-center text-gray-400 text-sm">No saved groups yet. Scan an older manifest and save it from the manifest view.</p>';
        return;
    }
    list.innerHTML = manifestGroups.map(group => `
        <section class="bg-white border border-gray-200 rounded-xl p-4 text-left">
            <div class="flex justify-between items-start gap-3">
                <div class="min-w-0">
                    <h3 class="font-bold text-sm text-slate-800 break-words">${escapeHtml(group.name)}</h3>
                    <p class="text-[10px] text-slate-500 mt-1">${group.shelves.length} addresses</p>
                </div>
                <button type="button" data-group-action="delete" data-group-id="${escapeHtml(group.id)}" class="text-red-600 text-xs font-bold px-2 py-1" aria-label="Delete ${escapeHtml(group.name)}">Delete</button>
            </div>
            <p class="text-xs text-slate-600 mt-2 break-words">${group.shelves.map(escapeHtml).join(', ')}</p>
            <div class="flex flex-wrap gap-2 mt-3">
                <button type="button" data-group-action="open" data-group-id="${escapeHtml(group.id)}" class="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-bold">Open</button>
                <button type="button" data-group-action="edit" data-group-id="${escapeHtml(group.id)}" class="bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold">Add / edit shelves</button>
                <button type="button" data-group-action="download" data-group-id="${escapeHtml(group.id)}" class="bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold">Download QR</button>
            </div>
        </section>
    `).join('');
    list.onclick = event => {
        let button = event.target;
        while (button && button !== list && !(button.getAttribute && button.getAttribute('data-group-action'))) {
            button = button.parentNode;
        }
        if (!button || button === list) return;
        const action = button.getAttribute('data-group-action');
        const groupId = button.getAttribute('data-group-id');
        const group = manifestGroups.find(item => item.id === groupId);
        if (!group) return;
        if (action === 'open') {
            window.location.href = getManifestUrl(group.shelves);
        } else if (action === 'edit') {
            closeGroupedModal();
            openBulkModal(group.id);
        } else if (action === 'download') {
            downloadManifestQRCode(group.name, group.shelves);
        } else if (action === 'delete' && confirm(`Delete manifest group "${group.name}"?`)) {
            manifestGroups = manifestGroups.filter(item => item.id !== group.id);
            saveManifestGroups();
            renderManifestGroups();
        }
    };
}

function saveCurrentManifestGroup(shelves) {
    const defaultName = shelves.length <= 2 ? shelves.join(' + ') : `${shelves[0]} + ${shelves.length - 1} more`;
    const name = prompt('Name this manifest group:', defaultName);
    if (!name || !name.trim()) return;
    manifestGroups.push({
        id: createManifestGroupId(),
        name: name.trim(),
        shelves: [...new Set(shelves.map(resolveShelfName))]
    });
    saveManifestGroups();
}

async function renameShelf(old) {
    const n = prompt(`Rename ${old}:`, old); if (!n || n === old) return;
    const trimmed = n.trim().toUpperCase();
    const oldName = normalizeShelfName(old);
    if (!trimmed || normalizeShelfName(trimmed) === oldName) return;
    products.forEach(p => { if ((p.Location || "").trim() === old.trim()) { p.Location = trimmed; syncToCloud(p); } });
    Object.keys(shelfAliases).forEach(alias => {
        if (normalizeShelfName(shelfAliases[alias]) === oldName) shelfAliases[alias] = trimmed;
    });
    shelfAliases[oldName] = trimmed;
    manifestGroups.forEach(group => {
        group.shelves = [...new Set(group.shelves.map(resolveShelfName))];
    });
    saveShelfAliases();
    saveManifestGroups();
    saveAndRefresh();
}
function resetCurrentShelf() {
    if (!currentRow || !confirm(`Clear shelf ${currentRow}?`)) return;
    products.forEach(p => { if ((p.Location || "").trim() === currentRow.trim()) { p.Location = ""; syncToCloud(p); } });
    saveAndRefresh();
}
function printQRCode() {
    const canvas = document.createElement("canvas"); canvas.width = 400; canvas.height = 420;
    const ctx = canvas.getContext("2d"); ctx.fillStyle = "white"; ctx.fillRect(0, 0, 400, 420);
    ctx.fillStyle = "black"; ctx.font = "bold 70px Arial"; ctx.textAlign = "center";
    ctx.fillText(currentRow, 200, 80);
    ctx.drawImage(document.querySelector("#qrcode img"), 40, 100, 320, 320);
    const link = document.createElement('a'); link.download = `${currentRow}.png`; link.href = canvas.toDataURL(); link.click();
}
function updateStats() {
    const counter = document.getElementById('stats-counter');
    if(counter) counter.innerText = `T: ${products.length.toLocaleString()} / A: ${products.filter(p => p.Location).length}`;
}
function escapeCsv(value) {
    const str = value === null || value === undefined ? '' : String(value);
    return `"${str.replace(/"/g, '""')}"`;
}

function ensureSpreadsheetLibrary(callback) {
    if (typeof XLSX !== 'undefined') {
        callback();
        return;
    }
    xlsxLoadCallbacks.push(callback);
    if (xlsxLoadCallbacks.length > 1) return;

    const script = document.createElement('script');
    script.src = 'vendor/xlsx-0.18.5.min.js';
    script.onload = () => {
        const callbacks = xlsxLoadCallbacks;
        xlsxLoadCallbacks = [];
        callbacks.forEach(onLoaded => onLoaded());
    };
    script.onerror = () => {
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
    const sample = products[0];
    const headers = sample._rawRow ? Object.keys(sample._rawRow) : ['Product ID', 'Tootekood', 'Nimi', 'EAN13', 'Stock Location', 'Location'];

    let hasOversizedCell = false;
    const rows = products.map(p => {
        const rawRow = p._rawRow ? { ...p._rawRow } : {};
        rawRow['Stock Location'] = p.Location || p['Stock Location'] || '';
        rawRow['Location'] = rawRow['Location'] || '';
        return headers.map(h => {
            const value = rawRow[h] ?? '';
            if (typeof value === 'string' && value.length > 32767) {
                hasOversizedCell = true;
                return value.slice(0, 32767);
            }
            return value;
        });
    });

    if (hasOversizedCell) alert('Some text was shortened to Excel\'s 32,767-character cell limit in this export.');

    const worksheetData = [headers, ...rows];
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    const workbookBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([workbookBuffer], { type: 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `adress_new_export.xlsx`;
    a.click();
}

function enterManifestMode(shelfList) {
    shelfList = [...new Set(shelfList.map(resolveShelfName))];
    document.getElementById('inputPanel').style.display = "none";
    document.getElementById('standardShelfView').style.display = "none";
    document.getElementById('bulkBtnHeader').style.display = "none";
    document.getElementById('clearBtn').style.display = "none";
    const nav = document.getElementById('shelf-nav');
    nav.classList.remove('hidden');
    document.getElementById('nav-shelf-id').innerText = "Manifest View";
    const mainArea = document.getElementById('mainDisplayArea');
    const search = document.createElement('input');
    search.type = 'search';
    search.autocomplete = 'off';
    search.placeholder = 'Search products by name or EAN...';
    search.setAttribute('aria-label', 'Search products by name or EAN');
    search.className = 'min-w-0 flex-1 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm';
    const toolbar = document.createElement('div');
    toolbar.className = 'flex gap-2 items-center';
    const saveGroupButton = document.createElement('button');
    saveGroupButton.type = 'button';
    saveGroupButton.className = 'shrink-0 bg-slate-800 text-white px-3 py-3 rounded-xl text-xs font-bold';
    saveGroupButton.innerText = 'Save group';
    saveGroupButton.onclick = () => saveCurrentManifestGroup(shelfList);
    toolbar.append(search, saveGroupButton);
    const container = document.createElement('div');
    container.className = "space-y-4 pb-20";
    const renderManifest = () => {
        const query = normalizeText(search.value);
        const matchingShelves = shelfList.map(name => {
            const shelfItems = products.filter(product => {
                if ((product.Location || '').trim() !== name.trim()) return false;
                if (!query) return true;
                const eans = Array.isArray(product.EAN13) ? product.EAN13 : (product.EAN13 ? [product.EAN13] : []);
                return normalizeText(product.Nimi || '').includes(query) || eans.some(ean => normalizeText(ean).includes(query));
            });
            return { name, shelfItems };
        }).filter(shelf => !query || shelf.shelfItems.length > 0);

        if (matchingShelves.every(shelf => shelf.shelfItems.length === 0)) {
            container.innerHTML = '<p class="p-6 text-center text-gray-400 text-sm">No products match your search.</p>';
            return;
        }

        container.innerHTML = matchingShelves.map(({ name, shelfItems }) => {
            const itemMarkup = shelfItems.map(product => {
                const eans = Array.isArray(product.EAN13) ? product.EAN13 : (product.EAN13 ? [product.EAN13] : []);
                const eanMarkup = eans.length
                    ? `<div class="mt-1 text-xs text-slate-500">EAN: ${eans.map(escapeHtml).join(', ')}</div>`
                    : '';
                return `<div class="p-4 border-b last:border-0 text-left"><div class="font-bold text-[10px] text-slate-400 uppercase mb-1">ID: ${escapeHtml(product['Product ID'])}</div><div class="font-bold text-slate-800 text-sm">${escapeHtml(product.Nimi || '')}</div>${eanMarkup}</div>`;
            }).join('');
            const emptyMessage = query ? '' : '<p class="p-4 text-center text-gray-300 text-xs italic">Empty</p>';
            return `<section class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden text-left"><div class="bg-slate-800 text-white p-3 font-black uppercase italic text-xs flex justify-between items-center gap-3"><span>${escapeHtml(name)}</span><div class="flex items-center gap-3"><span class="opacity-50">${shelfItems.length} items</span><button type="button" data-edit-shelf="${escapeHtml(name)}" class="bg-white/10 hover:bg-white/20 px-3 py-1 rounded font-bold normal-case" aria-label="Edit shelf ${escapeHtml(name)}">Edit</button></div></div><div class="p-1">${itemMarkup || emptyMessage}</div></section>`;
        }).join('');
        Array.prototype.forEach.call(container.querySelectorAll('[data-edit-shelf]'), button => {
            button.addEventListener('click', () => {
                const shelfName = button.getAttribute('data-edit-shelf');
                window.location.href = `${window.location.origin + window.location.pathname}?shelf=${encodeURIComponent(shelfName)}`;
            });
        });
    };
    search.addEventListener('input', renderManifest);
    mainArea.appendChild(toolbar);
    mainArea.appendChild(container);
    renderManifest();
}