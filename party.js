const typeColors = {
    normal: '#C6C6A7', fire: '#FF944D', water: '#6890F0', electric: '#F8D030',
    grass: '#78C850', ice: '#98D8D8', fighting: '#E05A47', poison: '#C165C1',
    ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
    rock: '#D1C17D', ghost: '#9B7FC9', dragon: '#8A65FF', dark: '#A29288',
    steel: '#B8B8D0', fairy: '#EE99AC'
};

const typeIcons = {
    normal: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/></svg>',
    fire: '<svg viewBox="0 0 24 24"><path d="M12 2c0 4-4 6-4 10a4 4 0 0 0 8 0c0-2-1-4-2-5 0 2-1 3-2 3s-1-2 0-8z"/></svg>',
    water: '<svg viewBox="0 0 24 24"><path d="M12 2.5C12 2.5 5 10.5 5 15a7 7 0 0 0 14 0c0-4.5-7-12.5-7-12.5z"/></svg>',
    electric: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 10-12h-7z"/></svg>',
    grass: '<svg viewBox="0 0 24 24"><path d="M17 3C11 3 5 8 5 16c0 1.5.5 3 1 4 1-3 4-6 8-7-3 2-5 5-5 7 6 0 12-5 12-13 0-2-1-4-4-4z"/></svg>',
    ice: '<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="#fff" stroke-width="2.5"/></svg>',
    fighting: '<svg viewBox="0 0 24 24"><path d="M7 7h10v7a5 5 0 0 1-10 0V7z"/></svg>',
    poison: '<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="6"/><rect x="9" y="15" width="6" height="5" rx="1"/></svg>',
    ground: '<svg viewBox="0 0 24 24"><path d="M2 19h20L15 7l-4 6-3-3z"/></svg>',
    flying: '<svg viewBox="0 0 24 24"><path d="M21 5c-6 0-12 4-15 11 4-1 8-1 11 1 2-4 4-8 4-12z"/></svg>',
    psychic: '<svg viewBox="0 0 24 24"><path d="M12 5C6.5 5 2 12 2 12s4.5 7 10 7 10-7 10-7-4.5-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>',
    bug: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="13" rx="5" ry="7"/><circle cx="12" cy="5" r="2.5"/></svg>',
    rock: '<svg viewBox="0 0 24 24"><polygon points="12,3 20,9 18,19 6,19 4,9"/></svg>',
    ghost: '<svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 0-7 7v10l3.5-2.5L12 20l3.5-2.5L19 20V10a7 7 0 0 0-7-7z"/></svg>',
    dragon: '<svg viewBox="0 0 24 24"><path d="M12 2L6 10l4 2-3 9 11-10-5-2z"/></svg>',
    dark: '<svg viewBox="0 0 24 24"><path d="M15 3a9 9 0 1 0 6 15.7A7.5 7.5 0 0 1 15 3z"/></svg>',
    steel: '<svg viewBox="0 0 24 24"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/></svg>',
    fairy: '<svg viewBox="0 0 24 24"><polygon points="12,2 14.5,9 22,12 14.5,15 12,22 9.5,15 2,12 9.5,9"/></svg>'
};

const regionRanges = {
    all: [1, 1025], kanto: [1, 151], johto: [152, 251], hoenn: [252, 386],
    sinnoh: [387, 493], unova: [494, 649], kalos: [650, 721],
    alola: [722, 809], galar: [810, 898], hisui: [899, 905], paldea: [906, 1025]
};

const heldItems = [
    { id: 'none', name: 'NONE', effect: 'No held item bonus.' },
    { id: 'leftovers', name: 'LEFTOVERS', effect: 'Restores 1/16 HP every turn.', statMult: { hp: 1.06 } },
    { id: 'choice-band', name: 'CHOICE BAND', effect: 'Boosts Attack by 1.5x (locks move).', statMult: { attack: 1.5 } },
    { id: 'choice-specs', name: 'CHOICE SPECS', effect: 'Boosts Sp. Atk by 1.5x (locks move).', statMult: { 'special-attack': 1.5 } },
    { id: 'choice-scarf', name: 'CHOICE SCARF', effect: 'Boosts Speed by 1.5x (locks move).', statMult: { speed: 1.5 } },
    { id: 'life-orb', name: 'LIFE ORB', effect: 'Boosts move power by 1.3x (10% recoil).', statMult: { attack: 1.3, 'special-attack': 1.3 } },
    { id: 'assault-vest', name: 'ASSAULT VEST', effect: 'Boosts Sp. Def by 1.5x.', statMult: { 'special-defense': 1.5 } },
    { id: 'eviolite', name: 'EVIOLITE', effect: 'Boosts Def & Sp. Def by 1.5x (unevolved).', statMult: { defense: 1.5, 'special-defense': 1.5 } },
    { id: 'rocky-helmet', name: 'ROCKY HELMET', effect: 'Damages contact attackers.', statMult: { defense: 1.1 } },
    { id: 'focus-sash', name: 'FOCUS SASH', effect: 'Survives a 1-hit KO from full HP.' },
    { id: 'muscle-band', name: 'MUSCLE BAND', effect: 'Physical moves +10% power.', statMult: { attack: 1.1 } },
    { id: 'wise-glasses', name: 'WISE GLASSES', effect: 'Special moves +10% power.', statMult: { 'special-attack': 1.1 } }
];

const natures = [
    { name: 'HARDY (NEUTRAL)', up: null, down: null },
    { name: 'ADAMANT (+ATK/-SPA)', up: 'attack', down: 'special-attack' },
    { name: 'JOLLY (+SPE/-SPA)', up: 'speed', down: 'special-attack' },
    { name: 'MODEST (+SPA/-ATK)', up: 'special-attack', down: 'attack' },
    { name: 'TIMID (+SPE/-ATK)', up: 'speed', down: 'attack' },
    { name: 'BOLD (+DEF/-ATK)', up: 'defense', down: 'attack' },
    { name: 'IMPISH (+DEF/-SPA)', up: 'defense', down: 'special-attack' },
    { name: 'CALM (+SPD/-ATK)', up: 'special-defense', down: 'attack' },
    { name: 'CAREFUL (+SPD/-SPA)', up: 'special-defense', down: 'special-attack' }
];

const typeWeaknesses = {
    normal: ['fighting'], fire: ['water', 'ground', 'rock'], water: ['electric', 'grass'],
    electric: ['ground'], grass: ['fire', 'ice', 'poison', 'flying', 'bug'],
    ice: ['fire', 'fighting', 'rock', 'steel'], fighting: ['flying', 'psychic', 'fairy'],
    poison: ['ground', 'psychic'], ground: ['water', 'grass', 'ice'],
    flying: ['electric', 'ice', 'rock'], psychic: ['bug', 'ghost', 'dark'],
    bug: ['fire', 'flying', 'rock'], rock: ['water', 'grass', 'fighting', 'ground', 'steel'],
    ghost: ['ghost', 'dark'], dragon: ['ice', 'dragon', 'fairy'],
    dark: ['fighting', 'bug', 'fairy'], steel: ['fire', 'fighting', 'ground'],
    fairy: ['poison', 'steel']
};

let allPokemon = [];
let typeFilterSet = null;
const moveDetailsCache = {};
let party = JSON.parse(localStorage.getItem('pokedex_party') || '[]');

const toPixelUpper = s => s.replace(/é/g, 'É').toUpperCase();

function saveParty() {
    localStorage.setItem('pokedex_party', JSON.stringify(party));
    document.getElementById('party-count').textContent = party.length;
}

function calcPartyStat(base, statName, level, natureName, itemId) {
    const iv = 15;
    let val = statName === 'hp'
        ? Math.floor(((2 * base + iv) * level) / 100) + level + 10
        : Math.floor(((2 * base + iv) * level) / 100) + 5;
    const n = natures.find(x => x.name === natureName);
    if (n) {
        if (n.up === statName) val = Math.floor(val * 1.1);
        if (n.down === statName) val = Math.floor(val * 0.9);
    }
    const it = heldItems.find(x => x.id === itemId);
    if (it && it.statMult && it.statMult[statName]) val = Math.floor(val * it.statMult[statName]);
    return val;
}

// Fetch & cache move details from PokeAPI
async function fetchMoveInfo(moveNameDisplay) {
    if (!moveNameDisplay) return null;
    const slug = moveNameDisplay.toLowerCase().trim().replace(/\s+/g, '-');
    if (moveDetailsCache[slug]) return moveDetailsCache[slug];

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/move/${slug}`);
        if (!res.ok) return null;
        const data = await res.json();
        const effectEntry = data.effect_entries.find(e => e.language.name === 'en');
        const effect = (effectEntry ? effectEntry.short_effect : 'No special effect.')
            .replace(/\$effect_chance%/g, data.effect_chance ? `${data.effect_chance}%` : '');

        const info = {
            name: moveNameDisplay,
            type: data.type.name,
            power: data.power ? `${data.power} DMG` : 'STATUS',
            pp: data.pp ? `${data.pp} PP` : '-',
            accuracy: data.accuracy ? `${data.accuracy}%` : '—',
            dmgClass: toPixelUpper(data.damage_class.name),
            effect: toPixelUpper(effect)
        };
        moveDetailsCache[slug] = info;
        return info;
    } catch {
        return null;
    }
}

function positionTooltip(e) {
    const tt = document.getElementById('move-tooltip');
    tt.style.left = `${Math.min(window.innerWidth - 275, e.clientX + 14)}px`;
    tt.style.top = `${Math.min(window.innerHeight - 130, e.clientY + 14)}px`;
}

// Populate all move chips in parallel with colors, icons, DMG/STAT, PP & hover tooltip
function hydrateMoveChips() {
    const chips = Array.from(document.querySelectorAll('.move-info-chip[data-move]'));
    chips.forEach(async (chip) => {
        const moveName = chip.dataset.move;
        if (!moveName) return;

        const info = await fetchMoveInfo(moveName);
        if (!info) {
            const meta = chip.querySelector('.move-chip-meta');
            if (meta) meta.textContent = 'N/A';
            return;
        }

        const color = typeColors[info.type] || '#94a3b8';
        chip.style.borderColor = color;
        chip.style.color = color;
        chip.innerHTML = `
            <span class="move-chip-left">
                <span class="move-chip-icon" style="background:${color}">${typeIcons[info.type] || typeIcons.normal}</span>
                <span class="move-chip-name">${info.name}</span>
            </span>
            <span class="move-chip-meta">${info.power} • ${info.pp}</span>
        `;

        chip.addEventListener('mouseenter', (e) => {
            const tt = document.getElementById('move-tooltip');
            tt.style.borderColor = color;
            tt.innerHTML = `
                <div class="move-tooltip-title" style="color:${color}">${info.name} (${toPixelUpper(info.type)})</div>
                <div class="move-tooltip-stats">[${info.dmgClass}] • ${info.power} • ${info.pp} • ACC: ${info.accuracy}</div>
                <div class="move-tooltip-effect">${info.effect}</div>
            `;
            tt.classList.remove('hidden');
            positionTooltip(e);
        });
        chip.addEventListener('mousemove', positionTooltip);
        chip.addEventListener('mouseleave', () => {
            document.getElementById('move-tooltip').classList.add('hidden');
        });
    });
}

// Custom Move Picker Dropdown (shows type color, icon, and DMG / STAT while choosing)
window.toggleMovePicker = async (e, memberIdx, moveIdx) => {
    e.stopPropagation();
    const menu = document.getElementById(`picker-${memberIdx}-${moveIdx}`);
    const isHidden = menu.classList.contains('hidden');

    document.querySelectorAll('.move-picker-menu').forEach(el => el.classList.add('hidden'));
    if (!isHidden) return;

    menu.classList.remove('hidden');

    const triggerRect = e.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - triggerRect.bottom;
    menu.classList.toggle('open-up', spaceBelow < 230);

    const member = party[memberIdx];
    const moves = member.availableMoves;

    // Collect moves already chosen in OTHER slots for this Pokémon
    const chosenElsewhere = new Set(
        member.selectedMoves.filter((mv, idx) => idx !== moveIdx && mv)
    );

    menu.innerHTML = `
        <input
            type="search"
            class="move-picker-search"
            placeholder="SEARCH MOVE..."
            autocomplete="off"
            onclick="event.stopPropagation()"
            oninput="filterMoveOptions(this)"
        >
        <div class="move-picker-list">
            ${moves.map(mv => {
                const isTaken = chosenElsewhere.has(mv);
                return `
                    <div
                        class="move-picker-option ${isTaken ? 'already-chosen' : ''}"
                        data-move-opt="${mv}"
                        data-taken="${isTaken ? '1' : '0'}"
                        ${isTaken ? '' : `onclick="selectPartyMove(${memberIdx}, ${moveIdx}, '${mv.replace(/'/g, "\\'")}')"`}
                    >
                        <span class="move-picker-option-left">
                            <span class="move-chip-icon" style="background:#475569"></span>
                            <span class="move-chip-name">${mv}</span>
                        </span>
                        <span class="move-picker-tag">${isTaken ? 'CHOSEN' : '...'}</span>
                    </div>
                `;
            }).join('')}
        </div>
        <div class="move-picker-no-results hidden">NO MOVES FOUND</div>
    `;

    const searchInput = menu.querySelector('.move-picker-search');
    if (searchInput) searchInput.focus();

    // Attach hover info popup + hydrate icons/colors for every option
    const optEls = menu.querySelectorAll('.move-picker-option[data-move-opt]');
    optEls.forEach(async (el) => {
        const mvName = el.dataset.moveOpt;
        const isTaken = el.dataset.taken === '1';

        const info = await fetchMoveInfo(mvName);
        if (!info) return;

        const color = isTaken ? '#475569' : (typeColors[info.type] || '#94a3b8');
        const kind = isTaken ? 'CHOSEN' : (info.power === 'STATUS' ? 'STAT' : info.power);
        if (!isTaken) el.style.color = color;

        el.innerHTML = `
            <span class="move-picker-option-left">
                <span class="move-chip-icon" style="background:${color}">${typeIcons[info.type] || typeIcons.normal}</span>
                <span class="move-chip-name">${info.name}</span>
            </span>
            <span class="move-picker-tag">${kind}</span>
        `;

        // Hover tooltip with full move info
        el.addEventListener('mouseenter', (ev) => {
            const tt = document.getElementById('move-tooltip');
            tt.style.borderColor = isTaken ? '#ef4444' : color;
            tt.innerHTML = `
                ${isTaken ? `<div style="color:#ef4444;font-size:0.44rem;margin-bottom:2px;">ALREADY CHOSEN</div>` : ''}
                <div class="move-tooltip-title" style="color:${typeColors[info.type] || '#94a3b8'}">${info.name} (${toPixelUpper(info.type)})</div>
                <div class="move-tooltip-stats">[${info.dmgClass}] • ${info.power} • ${info.pp} • ACC: ${info.accuracy}</div>
                <div class="move-tooltip-effect">${info.effect}</div>
            `;
            tt.classList.remove('hidden');
            positionTooltip(ev);
        });
        el.addEventListener('mousemove', positionTooltip);
        el.addEventListener('mouseleave', () => {
            document.getElementById('move-tooltip').classList.add('hidden');
        });
    });
};

window.filterMoveOptions = (input) => {
    const query = input.value.trim().toLowerCase();
    const menu = input.closest('.move-picker-menu');
    const options = menu.querySelectorAll('.move-picker-option');
    let visibleCount = 0;

    options.forEach(opt => {
        const name = (opt.dataset.moveOpt || '').toLowerCase();
        const match = name.includes(query);
        opt.classList.toggle('hidden', !match);
        if (match) visibleCount++;
    });

    const noResults = menu.querySelector('.move-picker-no-results');
    if (noResults) noResults.classList.toggle('hidden', visibleCount > 0);
};

window.selectPartyMove = (memberIdx, moveIdx, mvName) => {
    document.getElementById('move-tooltip').classList.add('hidden');
    party[memberIdx].selectedMoves[moveIdx] = mvName;
    renderParty();
};

document.addEventListener('click', () => {
    document.querySelectorAll('.move-picker-menu').forEach(el => el.classList.add('hidden'));
    document.getElementById('move-tooltip').classList.add('hidden');
});

// Populate Type dropdown
const typeSelect = document.getElementById('filter-type');
Object.keys(typeColors).forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = toPixelUpper(t);
    typeSelect.appendChild(opt);
});

// Load all 1025 Pokémon once
async function loadAllPokemon() {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1025');
    const data = await res.json();
    allPokemon = data.results.map((p, i) => ({
        id: i + 1,
        name: p.name,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i + 1}.png`
    }));
    applyFilters();
}

async function handleTypeChange() {
    const t = typeSelect.value;
    if (t === 'all') {
        typeFilterSet = null;
        applyFilters();
        return;
    }
    document.getElementById('filter-count').textContent = `LOADING ${toPixelUpper(t)}...`;
    const res = await fetch(`https://pokeapi.co/api/v2/type/${t}`);
    const data = await res.json();
    typeFilterSet = new Set(data.pokemon.map(p => p.pokemon.name));
    applyFilters();
}

function applyFilters() {
    const search = document.getElementById('filter-search').value.trim().toLowerCase();
    const region = document.getElementById('filter-region').value;
    const [regMin, regMax] = regionRanges[region];
    const minId = Number(document.getElementById('filter-min-id').value) || regMin;
    const maxId = Number(document.getElementById('filter-max-id').value) || regMax;
    const sort = document.getElementById('filter-sort').value;

    let filtered = allPokemon.filter(p => {
        if (p.id < Math.max(regMin, minId) || p.id > Math.min(regMax, maxId)) return false;
        if (typeFilterSet && !typeFilterSet.has(p.name)) return false;
        if (search && !p.name.includes(search) && !String(p.id).includes(search)) return false;
        return true;
    });

    if (sort === 'id-desc') filtered.sort((a, b) => b.id - a.id);
    else if (sort === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'name-desc') filtered.sort((a, b) => b.name.localeCompare(a.name));
    else filtered.sort((a, b) => a.id - b.id);

    document.getElementById('filter-count').textContent = `SHOWING ${filtered.length} POKÉMON`;

    const container = document.getElementById('browser-results');
    container.innerHTML = filtered.slice(0, 180).map(p => `
        <div class="mini-poke-card">
            <span class="mp-id">#${String(p.id).padStart(3, '0')}</span>
            <img src="${p.sprite}" alt="${p.name}" loading="lazy">
            <span class="mp-name">${toPixelUpper(p.name)}</span>
            <button class="mini-add-btn" onclick="addPokemonById(${p.id})">+ ADD</button>
        </div>
    `).join('');
}

window.addPokemonById = async (id) => {
    if (party.length >= 6) {
        alert('Party is full (6/6)! Remove a Pokémon first.');
        return;
    }
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();
    const availableMoves = [...new Set(data.moves.map(m => toPixelUpper(m.move.name.replace(/-/g, ' '))))].sort();
    const statsObj = {};
    data.stats.forEach(s => statsObj[s.stat.name] = s.base_stat);

    party.push({
        uid: Date.now() + Math.random(),
        id: data.id,
        name: data.name,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
        types: data.types.map(t => t.type.name),
        baseStats: statsObj,
        availableMoves: availableMoves.length ? availableMoves : ['STRUGGLE'],
        level: 50,
        moveCount: 4,
        selectedMoves: availableMoves.slice(0, 4),
        item: 'none',
        nature: 'HARDY (NEUTRAL)'
    });
    renderParty();
};

function renderParty() {
    saveParty();
    let totalStats = 0, totalLvl = 0;
    const coverageSet = new Set();
    const weakCounts = {};

    party.forEach(m => {
        totalLvl += m.level;
        m.types.forEach(t => {
            coverageSet.add(t);
            (typeWeaknesses[t] || []).forEach(w => weakCounts[w] = (weakCounts[w] || 0) + 1);
        });
        Object.keys(m.baseStats).forEach(k => {
            totalStats += calcPartyStat(m.baseStats[k], k, m.level, m.nature, m.item);
        });
    });

    const avgLvl = party.length ? Math.round(totalLvl / party.length) : 0;
    const score = party.length ? Math.round(Math.min(100, (totalStats / (6 * 1250)) * 85 + Math.min(15, coverageSet.size * 1.8))) : 0;
    const tier = !party.length ? 'EMPTY' : score >= 85 ? 'S-TIER (CHAMPION)' : score >= 68 ? 'A-TIER (ELITE FOUR)' : score >= 50 ? 'B-TIER (GYM LEADER)' : score >= 30 ? 'C-TIER (ADVENTURER)' : 'D-TIER (ROOKIE)';

    document.getElementById('team-rating').textContent = `${score} / 100`;
    document.getElementById('team-tier').textContent = tier;
    document.getElementById('team-avg-lvl').textContent = `LV. ${avgLvl}`;
    document.getElementById('team-total-stats').textContent = `${totalStats} TOTAL PWR`;

    document.getElementById('team-coverage').innerHTML = coverageSet.size
        ? [...coverageSet].map(t => `<span class="mini-type-badge" style="background:${typeColors[t] || '#555'}">${toPixelUpper(t)}</span>`).join('')
        : '<span class="summary-sub">NONE</span>';

    const topWeak = Object.entries(weakCounts).filter(([, c]) => c >= 2).sort((a, b) => b[1] - a[1]).slice(0, 6);
    document.getElementById('team-weaknesses').innerHTML = topWeak.length
        ? topWeak.map(([t, c]) => `<span class="mini-type-badge" style="background:${typeColors[t] || '#555'}">${toPixelUpper(t)} ×${c}</span>`).join('')
        : '<span class="summary-sub">BALANCED!</span>';

    let html = '';
    for (let i = 0; i < 6; i++) {
        const m = party[i];
        if (!m) {
            html += `<div class="party-slot empty-slot">SLOT ${i + 1} EMPTY<br>USE THE SEARCH PANEL<br>TO ADD A POKÉMON</div>`;
            continue;
        }
        const itObj = heldItems.find(it => it.id === m.item) || heldItems[0];
        const hp = calcPartyStat(m.baseStats.hp, 'hp', m.level, m.nature, m.item);
        const atk = calcPartyStat(m.baseStats.attack, 'attack', m.level, m.nature, m.item);
        const def = calcPartyStat(m.baseStats.defense, 'defense', m.level, m.nature, m.item);
        const spa = calcPartyStat(m.baseStats['special-attack'], 'special-attack', m.level, m.nature, m.item);
        const spd = calcPartyStat(m.baseStats['special-defense'], 'special-defense', m.level, m.nature, m.item);
        const spe = calcPartyStat(m.baseStats.speed, 'speed', m.level, m.nature, m.item);

        while (m.selectedMoves.length < m.moveCount) m.selectedMoves.push('');

        html += `
            <div class="party-slot">
                <div class="slot-top">
                    <div class="slot-identity">
                        <img src="${m.sprite}" alt="${m.name}">
                        <div>
                            <div class="slot-name" style="color:${typeColors[m.types[0]] || '#fff'}">#${String(m.id).padStart(3, '0')} ${toPixelUpper(m.name)}</div>
                            <div class="coverage-badges">${m.types.map(t => `<span class="mini-type-badge" style="background:${typeColors[t] || '#555'}">${toPixelUpper(t)}</span>`).join('')}</div>
                        </div>
                    </div>
                    <button class="slot-remove-btn" onclick="party.splice(${i},1);renderParty();">✕</button>
                </div>
                <div class="slot-controls-row">
                    <div class="slot-field"><label>LEVEL (1-100)</label><input type="number" min="1" max="100" value="${m.level}" onchange="party[${i}].level=Math.max(1,Math.min(100,Number(this.value)||1));renderParty();"></div>
                    <div class="slot-field"><label>HELD ITEM</label><select onchange="party[${i}].item=this.value;renderParty();">${heldItems.map(it => `<option value="${it.id}" ${m.item === it.id ? 'selected' : ''}>${it.name}</option>`).join('')}</select></div>
                </div>
                <div class="slot-field"><label>NATURE</label><select onchange="party[${i}].nature=this.value;renderParty();">${natures.map(n => `<option value="${n.name}" ${m.nature === n.name ? 'selected' : ''}>${n.name}</option>`).join('')}</select></div>
                <div class="slot-stats-bar"><span>HP:${hp}</span><span>ATK:${atk}</span><span>DEF:${def}</span><span>SPA:${spa}</span><span>SPD:${spd}</span><span>SPE:${spe}</span></div>
                <div class="slot-item-note">ITEM: ${toPixelUpper(itObj.effect)}</div>
                <div class="slot-moves-header">
                    <span>MOVES (${m.moveCount})</span>
                    <button class="move-count-toggle" onclick="party[${i}].moveCount=party[${i}].moveCount===4?6:4;party[${i}].selectedMoves=party[${i}].selectedMoves.slice(0,party[${i}].moveCount);renderParty();">SWITCH TO ${m.moveCount === 4 ? '6' : '4'} MOVES</button>
                </div>
                <div class="slot-moves-grid">
                    ${Array.from({ length: m.moveCount }).map((_, idx) => {
                        const mvName = m.selectedMoves[idx] || '';
                        return `
                            <div class="move-slot-wrapper">
                                <div class="move-info-chip" data-move="${mvName}">
                                    <span class="move-chip-name">${mvName || 'EMPTY MOVE'}</span>
                                    <span class="move-chip-meta">${mvName ? '...' : ''}</span>
                                </div>
                                <div class="custom-move-picker">
                                    <button type="button" class="move-picker-trigger" onclick="toggleMovePicker(event, ${i}, ${idx})">
                                        <span>${mvName ? 'CHANGE MOVE' : '-- PICK MOVE --'}</span>
                                        <span>▼</span>
                                    </button>
                                    <div class="move-picker-menu hidden" id="picker-${i}-${idx}"></div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    document.getElementById('party-slots-grid').innerHTML = html;
    hydrateMoveChips();
}

// Event Listeners
document.getElementById('filter-search').addEventListener('input', applyFilters);
document.getElementById('filter-region').addEventListener('change', applyFilters);
document.getElementById('filter-type').addEventListener('change', handleTypeChange);
document.getElementById('filter-min-id').addEventListener('input', applyFilters);
document.getElementById('filter-max-id').addEventListener('input', applyFilters);
document.getElementById('filter-sort').addEventListener('change', applyFilters);
document.getElementById('clear-party-btn').addEventListener('click', () => {
    if (confirm('Clear your entire Pokémon party?')) { party = []; renderParty(); }
});

// Sync across tabs automatically
window.addEventListener('storage', (e) => {
    if (e.key === 'pokedex_party') {
        party = JSON.parse(e.newValue || '[]');
        renderParty();
    }
});
function applySavedTheme() {
    const themeKey = (localStorage.getItem('pokedex_theme') || 'default').toLowerCase();
    const root = document.documentElement;

    if (themeKey === 'default') {
        root.style.setProperty('--poke-theme-color', '#4ade80');
        root.style.setProperty('--main-bg-image', "url('bakgrunn.jpg')");
        root.style.setProperty('--main-bg-overlay', 'rgba(15, 23, 42, 0.78)');
        root.style.setProperty('--frame-bg-image', "url('ramme-bakgrunn.jpg')");
        root.style.setProperty('--frame-tint', 'rgba(220, 10, 45, 0.82)');
        root.style.setProperty('--frame-border', '#8b0016');
    } 
    else {
        const color = typeColors[themeKey] || '#4ade80';
        const hex = color.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        root.style.setProperty('--poke-theme-color', color);
        root.style.setProperty('--main-bg-image', `url('Pictures/background_${themeKey}.jpg')`);
        root.style.setProperty('--main-bg-overlay', `rgba(${r}, ${g}, ${b}, 0.42)`); // Colored tint over background
        root.style.setProperty('--frame-bg-image', `url('Pictures/banner_${themeKey}.jpg')`);
        root.style.setProperty('--frame-tint', `rgba(${r}, ${g}, ${b}, 0.55)`);
        root.style.setProperty('--frame-border', color);
    }
}

// Keep theme synced across tabs
window.addEventListener('storage', (e) => {
    if (e.key === 'pokedex_theme') applySavedTheme();
});

applySavedTheme();
renderParty();
loadAllPokemon();