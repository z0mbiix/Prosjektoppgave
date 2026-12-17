// Region & Generation Configuration
const regionConfigs = {
    kanto: {
        name: 'KANTO REGION',
        genLabel: 'GENERATION I',
        rangeText: 'POKÉDEX #001 - #151',
        offset: 0,
        limit: 151
    },
    johto: {
        name: 'JOHTO REGION',
        genLabel: 'GENERATION II',
        rangeText: 'POKÉDEX #152 - #251',
        offset: 151,
        limit: 100
    },
    hoenn: {
        name: 'HOENN REGION',
        genLabel: 'GENERATION III',
        rangeText: 'POKÉDEX #252 - #386',
        offset: 251,
        limit: 135
    },
    sinnoh: {
        name: 'SINNOH REGION',
        genLabel: 'GENERATION IV',
        rangeText: 'POKÉDEX #387 - #493',
        offset: 386,
        limit: 107
    },
    unova: {
        name: 'UNOVA REGION',
        genLabel: 'GENERATION V',
        rangeText: 'POKÉDEX #494 - #649',
        offset: 493,
        limit: 156
    },
    kalos: {
        name: 'KALOS REGION',
        genLabel: 'GENERATION VI',
        rangeText: 'POKÉDEX #650 - #721',
        offset: 649,
        limit: 72
    },
    alola: {
        name: 'ALOLA REGION',
        genLabel: 'GENERATION VII',
        rangeText: 'POKÉDEX #722 - #809',
        offset: 721,
        limit: 88
    },
    galar: {
        name: 'GALAR REGION',
        genLabel: 'GENERATION VIII',
        rangeText: 'POKÉDEX #810 - #898',
        offset: 809,
        limit: 89
    },
    hisui: {
        name: 'HISUI REGION',
        genLabel: 'GENERATION VIII',
        rangeText: 'POKÉDEX #899 - #905',
        offset: 898,
        limit: 7
    },
    paldea: {
        name: 'PALDEA REGION',
        genLabel: 'GENERATION IX',
        rangeText: 'POKÉDEX #906 - #1025',
        offset: 905,
        limit: 120
    },
    all: {
        name: 'ALL REGIONS',
        genLabel: 'GENERATIONS I - IX',
        rangeText: 'POKÉDEX #001 - #1025',
        offset: 0,
        limit: 1025
    }
};

// Application State
let allPokemon = [];
let currentRegionKey = 'kanto';
let currentPokemonId = null;
let currentPokemonName = '';
let viewMode = '2d';
let isShiny = false;
let activeTheme = 'default';

// Moves Pagination & Cache
let currentPokemonMoves = [];
let currentMovesPage = 0;
const MOVES_PER_PAGE = 4;
const moveCache = {};

// Actual visible bounding box of the POKÉMON sprite
let spriteBounds = { minX: 0, maxX: 1, minY: 0, maxY: 1 };

// 3D Rotation Variables
let rotX = 0;
let rotY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;
let autoRotateInterval = null;

// Element Colors
const typeColors = {
    normal: '#C6C6A7', fire: '#FF944D', water: '#6890F0', electric: '#F8D030',
    grass: '#78C850', ice: '#98D8D8', fighting: '#E05A47', poison: '#C165C1',
    ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
    rock: '#D1C17D', ghost: '#9B7FC9', dragon: '#8A65FF', dark: '#A29288',
    steel: '#B8B8D0', fairy: '#EE99AC'
};

// Element SVG Icons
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

// Quadruped / back-bearing POKÉMON for accurate body part hover
const quadrupedBackList = [
    'bulbasaur', 'ivysaur', 'venusaur', 'caterpie', 'weedle', 'rattata', 'raticate',
    'ekans', 'sandshrew', 'nidoran-f', 'nidorina', 'nidoran-m', 'nidorino',
    'vulpix', 'ninetales', 'paras', 'parasect', 'venonat', 'diglett', 'dugtrio',
    'persian', 'growlithe', 'arcanine', 'ponyta', 'rapidash', 'slowpoke',
    'seel', 'dewgong', 'shellder', 'onix', 'krabby', 'kingler', 'cubone',
    'rhyhorn', 'tangela', 'kangaskhan', 'horsea', 'goldeen', 'seaking',
    'tauros', 'lapras', 'eevee', 'vaporeon', 'jolteon', 'flareon',
    'omanyte', 'omastar', 'kabuto', 'aerodactyl', 'snorlax', 'chikorita',
    'bayleef', 'meganium', 'cyndaquil', 'quilava', 'sentret', 'houndour',
    'houndoom', 'phanpy', 'donphan', 'stantler', 'raikou', 'entei', 'suicune',
    'mudkip', 'poochyena', 'mightyena', 'zigzagoon', 'linoone', 'torkoal',
    'electrike', 'manectric', 'numel', 'camerupt', 'absol', 'metagross'
];

// DOM Elements
const gridEl = document.getElementById('pokemon-grid');
const mainWrapper = document.getElementById('main-wrapper');
const inspectorEl = document.getElementById('pokedex-inspector');
const displayImg = document.getElementById('pokemon-display-img');
const pixelCanvas = document.getElementById('pixel-reader-canvas');
const pixelCtx = pixelCanvas.getContext('2d', { willReadFrequently: true });

// Preserves capital É in Press Start 2P font
function toPixelUpper(str) {
    return str.replace(/é/g, 'É').toUpperCase();
}

// Helper: Convert Hex to RGBA
function hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Load Pokémon by Region
async function loadRegion(regionKey = 'kanto') {
    currentRegionKey = regionKey;
    const config = regionConfigs[regionKey];

    document.getElementById('region-title').textContent = config.name;
    document.getElementById('region-meta').textContent = `${config.genLabel} • ${config.rangeText}`;

    gridEl.innerHTML = '<div class="loading-text">LOADING POKÉDEX DATA...</div>';
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${config.offset}&limit=${config.limit}`);
        const data = await res.json();
        
        allPokemon = data.results.map((p, index) => {
            const pokedexId = config.offset + index + 1;
            return {
                id: pokedexId,
                name: p.name,
                pixelSprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokedexId}.png`
            };
        });

        renderGrid(allPokemon);
    } catch (err) {
        gridEl.innerHTML = '<div class="loading-text">FAILED TO LOAD POKÉMON DATA.</div>';
    }
}

// Render Pixel Sprite Grid
function renderGrid(list) {
    gridEl.innerHTML = '';
    list.forEach(poke => {
        const card = document.createElement('div');
        card.className = 'poke-card';
        if (poke.id === currentPokemonId) card.classList.add('selected');
        card.dataset.id = poke.id;

        card.innerHTML = `
            <span class="poke-num">#${String(poke.id).padStart(3, '0')}</span>
            <img src="${poke.pixelSprite}" alt="${toPixelUpper(poke.name)}" loading="lazy">
            <span class="poke-name">${toPixelUpper(poke.name)}</span>
        `;

        card.addEventListener('click', () => selectPokemon(poke.id));
        gridEl.appendChild(card);
    });
}

// Select and Inspect a POKÉMON
async function selectPokemon(id) {
    if (id < 1 || id > 1025) return;
    currentPokemonId = id;

    mainWrapper.classList.add('inspector-open');
    inspectorEl.classList.remove('hidden');

    document.querySelectorAll('.poke-card').forEach(c => {
        c.classList.toggle('selected', Number(c.dataset.id) === id);
    });

    rotX = 0;
    rotY = 0;
    updateModelTransform();

    const [pokeRes, speciesRes] = await Promise.all([
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
        fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)
    ]);
    const pokeData = await pokeRes.json();
    const speciesData = await speciesRes.json();
    currentPokemonName = pokeData.name.toLowerCase();

    if (activeTheme === 'default') {
        const primaryType = pokeData.types[0].type.name;
        const primaryColor = typeColors[primaryType] || '#4ade80';
        document.documentElement.style.setProperty('--poke-theme-color', primaryColor);
    }

    const evoRes = await fetch(speciesData.evolution_chain.url);
    const evoData = await evoRes.json();
    const evoStageText = getEvolutionStage(evoData.chain, pokeData.name);

    updateDisplayImage(pokeData);
    populateTabs(pokeData, speciesData, evoStageText, evoData.chain);
}

// Calculate Visible Sprite Bounding Box
function calculateSpriteBounds(width, height) {
    const imgData = pixelCtx.getImageData(0, 0, width, height).data;
    let minX = width, maxX = 0, minY = height, maxY = 0;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const alpha = imgData[(y * width + x) * 4 + 3];
            if (alpha > 40) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
            }
        }
    }

    if (minX >= maxX || minY >= maxY) {
        spriteBounds = { minX: 0, maxX: 1, minY: 0, maxY: 1 };
    } else {
        spriteBounds = {
            minX: minX / width,
            maxX: maxX / width,
            minY: minY / height,
            maxY: maxY / height
        };
    }
}

// Update 2D / 3D & Shiny Display Image
function updateDisplayImage(pokeData) {
    let imgUrl = '';

    if (viewMode === '2d') {
        imgUrl = isShiny 
            ? pokeData.sprites.other['official-artwork'].front_shiny 
            : pokeData.sprites.other['official-artwork'].front_default;
        displayImg.classList.remove('mode-3d');
        document.getElementById('drag-hint').classList.add('hidden');
        stopAutoRotate();
    } else {
        imgUrl = isShiny 
            ? pokeData.sprites.other['home'].front_shiny 
            : pokeData.sprites.other['home'].front_default;
        displayImg.classList.add('mode-3d');
        document.getElementById('drag-hint').classList.remove('hidden');
        startAutoRotate();
    }

    displayImg.src = imgUrl;

    displayImg.onload = () => {
        pixelCanvas.width = displayImg.naturalWidth;
        pixelCanvas.height = displayImg.naturalHeight;
        pixelCtx.clearRect(0, 0, pixelCanvas.width, pixelCanvas.height);
        pixelCtx.drawImage(displayImg, 0, 0);
        calculateSpriteBounds(pixelCanvas.width, pixelCanvas.height);
    };
}

// Fetch Move Details
async function getMoveDetails(moveEntry) {
    const name = moveEntry.move.name;
    const learnLevel = moveEntry.learnLevel;

    if (moveCache[name]) {
        return { ...moveCache[name], learnLevel };
    }

    const res = await fetch(moveEntry.move.url);
    const data = await res.json();

    const power = data.power ? `${data.power} DMG` : 'STATUS';
    const pp = data.pp ? `${data.pp} PP` : '-';
    const rawType = data.type.name;
    const moveColor = typeColors[rawType] || '#FFFFFF';
    const moveIcon = typeIcons[rawType] || typeIcons.normal;
    const dmgClass = toPixelUpper(data.damage_class.name);

    const effectEntry = data.effect_entries.find(e => e.language.name === 'en');
    let effectText = effectEntry ? effectEntry.short_effect : 'NO SPECIAL EFFECT.';
    effectText = effectText.replace(/\$effect_chance%/g, data.effect_chance ? `${data.effect_chance}%` : '');

    const baseDetails = {
        name: toPixelUpper(name.replace(/-/g, ' ')),
        power,
        pp,
        rawType,
        moveColor,
        moveIcon,
        dmgClass,
        effect: toPixelUpper(effectText)
    };

    moveCache[name] = baseDetails;
    return { ...baseDetails, learnLevel };
}

// Filter authentic level-up moves for this exact Pokémon stage
function getAuthenticStageMoves(pokeMoves) {
    const validMoves = [];

    pokeMoves.forEach(m => {
        const levelDetails = m.version_group_details.filter(
            d => d.move_learn_method.name === 'level-up'
        );

        if (levelDetails.length > 0) {
            const minLevel = Math.min(...levelDetails.map(d => d.level_learned_at));
            validMoves.push({
                move: m.move,
                learnLevel: minLevel
            });
        }
    });

    if (validMoves.length === 0) {
        return pokeMoves.slice(0, 12).map(m => ({ move: m.move, learnLevel: 1 }));
    }

    return validMoves.sort((a, b) => a.learnLevel - b.learnLevel);
}

// Render Moves Page
function renderMovesPage() {
    const movesList = document.getElementById('moves-list');
    const pageIndicator = document.getElementById('moves-page-indicator');
    const prevBtn = document.getElementById('prev-moves-btn');
    const nextBtn = document.getElementById('next-moves-btn');

    const totalPages = Math.max(1, Math.ceil(currentPokemonMoves.length / MOVES_PER_PAGE));
    if (currentMovesPage >= totalPages) currentMovesPage = totalPages - 1;
    if (currentMovesPage < 0) currentMovesPage = 0;

    const start = currentMovesPage * MOVES_PER_PAGE;
    const pageItems = currentPokemonMoves.slice(start, start + MOVES_PER_PAGE);

    movesList.innerHTML = pageItems.map(m => `
        <li style="color: ${m.moveColor}">
            <div class="move-top-row">
                <div class="move-name-group">
                    <span class="move-type-icon" style="background: ${m.moveColor}">${m.moveIcon}</span>
                    <span class="move-title">${m.name}</span>
                </div>
                <span class="move-stats-tags">LV.${m.learnLevel} • ${m.power} • ${m.pp}</span>
            </div>
            <div class="move-effect-desc">[${m.dmgClass}] ${m.effect}</div>
        </li>
    `).join('');

    pageIndicator.textContent = `${currentMovesPage + 1} / ${totalPages}`;
    prevBtn.disabled = currentMovesPage === 0;
    nextBtn.disabled = currentMovesPage >= totalPages - 1;
}

// Parse Evolution Requirement
function formatEvolutionRequirement(detailsArray) {
    if (!detailsArray || detailsArray.length === 0) {
        return { text: 'LEVEL UP', itemSprite: null };
    }

    if (detailsArray.length > 1) {
        return { text: 'VARIOUS STONES / FRIENDSHIP', itemSprite: null };
    }

    const d = detailsArray[0];
    const trigger = d.trigger ? d.trigger.name : '';

    if (d.item) {
        const itemName = d.item.name;
        return {
            text: toPixelUpper(itemName.replace(/-/g, ' ')),
            itemSprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${itemName}.png`
        };
    }

    if (d.min_happiness) {
        return { text: `FRIENDSHIP (${d.min_happiness}+)`, itemSprite: null };
    }

    if (d.min_level) {
        return { text: `LV. ${d.min_level}`, itemSprite: null };
    }

    if (trigger === 'trade') {
        if (d.held_item) {
            const itemName = d.held_item.name;
            return {
                text: `TRADE + ${toPixelUpper(itemName.replace(/-/g, ' '))}`,
                itemSprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${itemName}.png`
            };
        }
        return { text: 'TRADE', itemSprite: null };
    }

    return { text: toPixelUpper(trigger.replace(/-/g, ' ') || 'EVOLVE'), itemSprite: null };
}

function extractIdFromUrl(url) {
    const parts = url.split('/').filter(Boolean);
    return Number(parts[parts.length - 1]);
}

// Build Visual Evolution Timeline in Tab 4
function renderEvolutionTimeline(chain, activeName) {
    const timelineEl = document.getElementById('evo-timeline');
    const nodes = [];
    let current = chain;

    while (current) {
        const speciesName = current.species.name;
        const speciesId = extractIdFromUrl(current.species.url);
        const req = nodes.length > 0 ? formatEvolutionRequirement(current.evolution_details) : null;

        nodes.push({
            id: speciesId,
            name: speciesName,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${speciesId}.png`,
            req
        });

        if (current.evolves_to.length > 1 && current.species.name === activeName) {
            let html = `
                <div class="evo-stage-node current-stage" onclick="selectPokemon(${speciesId})">
                    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${speciesId}.png" alt="${speciesName}">
                    <span class="evo-stage-name">${toPixelUpper(speciesName)}</span>
                </div>
            `;
            const branches = current.evolves_to.slice(0, 3);
            html += `<div style="display:flex; flex-direction:column; gap:6px;">`;
            branches.forEach(branch => {
                const bId = extractIdFromUrl(branch.species.url);
                const bReq = formatEvolutionRequirement(branch.evolution_details);
                html += `
                    <div style="display:flex; align-items:center; gap:6px;">
                        <div class="evo-connector">
                            <span class="evo-arrow-icon">➔</span>
                            <div class="evo-req-badge">
                                ${bReq.itemSprite ? `<img class="evo-stone-icon" src="${bReq.itemSprite}" alt="${bReq.text}">` : ''}
                                <span>${bReq.text}</span>
                            </div>
                        </div>
                        <div class="evo-stage-node" onclick="selectPokemon(${bId})">
                            <img style="width:42px;height:42px" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${bId}.png" alt="${branch.species.name}">
                            <span class="evo-stage-name">${toPixelUpper(branch.species.name)}</span>
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
            timelineEl.innerHTML = html;
            return;
        }

        const matchingBranch = current.evolves_to.find(e => e.species.name === activeName);
        current = matchingBranch || current.evolves_to[0];
    }

    if (nodes.length === 1) {
        timelineEl.innerHTML = `
            <div class="evo-stage-node current-stage">
                <img src="${nodes[0].sprite}" alt="${nodes[0].name}">
                <span class="evo-stage-name">${toPixelUpper(nodes[0].name)} (NO EVOLUTION)</span>
            </div>
        `;
        return;
    }

    timelineEl.innerHTML = nodes.map((node, index) => {
        const isCurrent = node.name === activeName;
        const connectorHtml = index > 0 ? `
            <div class="evo-connector">
                <span class="evo-arrow-icon">➔</span>
                <div class="evo-req-badge">
                    ${node.req.itemSprite ? `<img class="evo-stone-icon" src="${node.req.itemSprite}" alt="${node.req.text}">` : ''}
                    <span>${node.req.text}</span>
                </div>
            </div>
        ` : '';

        return `
            ${connectorHtml}
            <div class="evo-stage-node ${isCurrent ? 'current-stage' : ''}" onclick="selectPokemon(${node.id})">
                <img src="${node.sprite}" alt="${node.name}">
                <span class="evo-stage-name">${toPixelUpper(node.name)}</span>
            </div>
        `;
    }).join('');
}

// Populate All 4 Tabs in English
async function populateTabs(poke, species, evoStageText, evoChain) {
    // Tab 1: Info
    document.getElementById('info-name').textContent = `#${String(poke.id).padStart(3, '0')} ${toPixelUpper(poke.name)}`;
    
    const typesEl = document.getElementById('info-types');
    typesEl.innerHTML = poke.types.map(t => {
        const engType = t.type.name;
        return `<span class="type-badge" style="background:${typeColors[engType] || '#555'}">${toPixelUpper(engType)}</span>`;
    }).join('');

    const genusObj = species.genera.find(g => g.language.name === 'en');
    const rawGenus = genusObj ? genusObj.genus : 'UNKNOWN POKÉMON';
    document.getElementById('info-genus').textContent = toPixelUpper(rawGenus);

    const avgHeight = poke.height / 10;
    const avgWeight = poke.weight / 10;
    document.getElementById('info-height').textContent = `${(avgHeight * 0.85).toFixed(2)}M - ${(avgHeight * 1.15).toFixed(2)}M`;
    document.getElementById('info-weight').textContent = `${(avgWeight * 0.85).toFixed(1)}KG - ${(avgWeight * 1.15).toFixed(1)}KG`;
    document.getElementById('info-evo').textContent = evoStageText;

    const abilitiesText = poke.abilities
        .map(a => toPixelUpper(a.ability.name.replace(/-/g, ' ')))
        .join(' • ');
    document.getElementById('info-abilities').textContent = abilitiesText;

    const rawHabitat = species.habitat ? species.habitat.name.replace(/-/g, ' ') : 'UNKNOWN';
    document.getElementById('info-habitat').textContent = toPixelUpper(rawHabitat);
    document.getElementById('info-capture').textContent = `${species.capture_rate} / 255`;

    // Tab 2: Stats & IVs
    const statsContainer = document.getElementById('stats-container');
    let totalStats = 0;
    statsContainer.innerHTML = poke.stats.map(s => {
        const base = s.base_stat;
        totalStats += base;
        const avgIV = 15;
        const percent = Math.min(100, (base / 180) * 100);
        return `
            <div class="stat-row">
                <span class="stat-name">${toPixelUpper(s.stat.name.replace('special-', 'SP.'))}</span>
                <div class="stat-bar-bg">
                    <div class="stat-bar-fill" style="width: ${percent}%"></div>
                </div>
                <span class="stat-val">${base} (IV ~${avgIV})</span>
            </div>
        `;
    }).join('');
    document.getElementById('stats-total').textContent = `TOTAL: ${totalStats}`;

    // Tab 4: Pokédex Description + Evolution Timeline
    const englishEntries = species.flavor_text_entries
        .filter(entry => entry.language.name === 'en')
        .map(entry => entry.flavor_text.replace(/[\n\f\r]/g, ' ').replace(/\s+/g, ' ').trim());
    
    const uniqueEntries = [...new Set(englishEntries)];
    const combinedDexText = uniqueEntries.length > 1
        ? `${uniqueEntries[0]} ${uniqueEntries[1]}`
        : (uniqueEntries[0] || 'NO POKÉDEX DATA AVAILABLE.');

    document.getElementById('dex-description').textContent = toPixelUpper(combinedDexText);
    renderEvolutionTimeline(evoChain, poke.name);

    // Tab 3: Authentic Stage Moves, Sorted by Element
    const movesList = document.getElementById('moves-list');
    movesList.innerHTML = '<li class="move-effect-desc" style="color:#fff">LOADING STAGE MOVES...</li>';
    currentMovesPage = 0;

    const stageMoves = getAuthenticStageMoves(poke.moves);
    const detailedMoves = await Promise.all(stageMoves.map(m => getMoveDetails(m)));

    detailedMoves.sort((a, b) => {
        if (a.rawType !== b.rawType) {
            return a.rawType.localeCompare(b.rawType);
        }
        return a.learnLevel - b.learnLevel;
    });

    currentPokemonMoves = detailedMoves;
    renderMovesPage();
}

// Get Evolution Stage Text
function getEvolutionStage(chain, targetName) {
    let stages = [];
    let current = chain;

    while (current) {
        stages.push(current.species.name);
        const match = current.evolves_to.find(e => e.species.name === targetName);
        current = match || current.evolves_to[0];
    }

    if (stages.length === 1) return 'SINGLE-EVO';
    const currentStage = stages.indexOf(targetName) + 1;
    return `STAGE ${currentStage > 0 ? currentStage : 1} OF ${stages.length}`;
}

// --- 3D ROTATION ---
function startAutoRotate() {
    stopAutoRotate();
    autoRotateInterval = setInterval(() => {
        if (!isDragging && viewMode === '3d') {
            rotY = (rotY + 1) % 360;
            updateModelTransform();
        }
    }, 30);
}

function stopAutoRotate() {
    clearInterval(autoRotateInterval);
    rotX = 0;
    rotY = 0;
    updateModelTransform();
}

function updateModelTransform() {
    if (viewMode === '3d') {
        displayImg.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    } else {
        displayImg.style.transform = 'none';
    }
}

displayImg.addEventListener('mousedown', (e) => {
    if (viewMode !== '3d') return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
});

window.addEventListener('mousemove', (e) => {
    if (!isDragging || viewMode !== '3d') return;
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    rotY += deltaX * 0.8;
    rotX = Math.max(-60, Math.min(60, rotX - deltaY * 0.8));
    startX = e.clientX;
    startY = e.clientY;
    updateModelTransform();
});

window.addEventListener('mouseup', () => {
    isDragging = false;
});

// --- ACCURATE HEX COLOR & BODY PART ON HOVER ---
const tooltip = document.getElementById('color-tooltip');
const tooltipSwatch = document.getElementById('tooltip-swatch');
const tooltipPart = document.getElementById('tooltip-part');
const tooltipHex = document.getElementById('tooltip-hex');

displayImg.addEventListener('mousemove', (e) => {
    const rect = displayImg.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const canvasX = Math.floor(relX * pixelCanvas.width);
    const canvasY = Math.floor(relY * pixelCanvas.height);

    const pixel = pixelCtx.getImageData(canvasX, canvasY, 1, 1).data;
    const alpha = pixel[3];

    if (alpha > 50) {
        const hex = `#${((1 << 24) + (pixel[0] << 16) + (pixel[1] << 8) + pixel[2]).toString(16).slice(1).toUpperCase()}`;
        
        const normX = Math.max(0, Math.min(1, (relX - spriteBounds.minX) / (spriteBounds.maxX - spriteBounds.minX)));
        const normY = Math.max(0, Math.min(1, (relY - spriteBounds.minY) / (spriteBounds.maxY - spriteBounds.minY)));

        const isQuadruped = quadrupedBackList.includes(currentPokemonName);
        let bodyPart = 'TORSO / BODY';

        if (isQuadruped) {
            if (normY < 0.48 && normX > 0.42) {
                bodyPart = 'BACK / SHELL / BULB';
            } else if (normY < 0.58 && normX <= 0.45) {
                bodyPart = 'HEAD / FACE / EARS';
            } else if (normY >= 0.72) {
                bodyPart = 'LEGS / PAWS';
            } else if (normX > 0.80) {
                bodyPart = 'REAR / TAIL';
            } else {
                bodyPart = 'CHEST / TORSO';
            }
        } else {
            if (normY < 0.30) {
                bodyPart = 'HEAD / EARS';
            } else if (normY >= 0.75) {
                bodyPart = 'LEGS / FEET';
            } else if (normX < 0.24) {
                bodyPart = 'RIGHT ARM / WING';
            } else if (normX > 0.76) {
                bodyPart = 'LEFT ARM / TAIL';
            } else {
                bodyPart = 'CHEST / TORSO';
            }
        }

        tooltipSwatch.style.backgroundColor = hex;
        tooltipPart.textContent = bodyPart;
        tooltipHex.textContent = hex;

        tooltip.style.left = `${e.clientX + 15}px`;
        tooltip.style.top = `${e.clientY + 15}px`;
        tooltip.classList.remove('hidden');
    } else {
        tooltip.classList.add('hidden');
    }
});

displayImg.addEventListener('mouseleave', () => {
    tooltip.classList.add('hidden');
});

// --- BUTTONS & NAVIGATION ---
document.getElementById('btn-2d').addEventListener('click', () => {
    viewMode = '2d';
    document.getElementById('btn-2d').classList.add('active');
    document.getElementById('btn-3d').classList.remove('active');
    if (currentPokemonId) selectPokemon(currentPokemonId);
});

document.getElementById('btn-3d').addEventListener('click', () => {
    viewMode = '3d';
    document.getElementById('btn-3d').classList.add('active');
    document.getElementById('btn-2d').classList.remove('active');
    if (currentPokemonId) selectPokemon(currentPokemonId);
});

document.getElementById('btn-shiny').addEventListener('click', (e) => {
    isShiny = !isShiny;
    e.currentTarget.classList.toggle('active', isShiny);
    if (currentPokemonId) selectPokemon(currentPokemonId);
});

document.getElementById('prev-moves-btn').addEventListener('click', () => {
    currentMovesPage--;
    renderMovesPage();
});

document.getElementById('next-moves-btn').addEventListener('click', () => {
    currentMovesPage++;
    renderMovesPage();
});

document.getElementById('prev-pokemon').addEventListener('click', () => selectPokemon(currentPokemonId - 1));
document.getElementById('next-pokemon').addEventListener('click', () => selectPokemon(currentPokemonId + 1));

document.addEventListener('keydown', (e) => {
    if (!currentPokemonId) return;
    if (e.key === 'ArrowLeft') selectPokemon(currentPokemonId - 1);
    if (e.key === 'ArrowRight') selectPokemon(currentPokemonId + 1);
    if (e.key === 'Escape') closeInspector();
});

function closeInspector() {
    currentPokemonId = null;
    mainWrapper.classList.remove('inspector-open');
    inspectorEl.classList.add('hidden');
    stopAutoRotate();
    document.querySelectorAll('.poke-card').forEach(c => c.classList.remove('selected'));
}

document.getElementById('close-btn').addEventListener('click', closeInspector);

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
});

document.getElementById('search-input').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allPokemon.filter(p => 
        p.name.includes(term) || String(p.id).includes(term)
    );
    renderGrid(filtered);
});

document.getElementById('gen-select').addEventListener('change', (e) => {
    loadRegion(e.target.value);
});

// --- SETTINGS & POKÉMON TYPE THEMES ---
function initThemeButtons() {
    const themeGrid = document.getElementById('theme-grid');
    const allThemes = ['default', ...Object.keys(typeColors)];

    themeGrid.innerHTML = allThemes.map(type => {
        const bg = type === 'default' ? '#dc0a2d' : typeColors[type];
        const label = type === 'default' ? 'POKÉDEX DEFAULT' : toPixelUpper(type);
        return `<button class="theme-choice-btn" data-theme="${type}" style="background:${bg}">${label}</button>`;
    }).join('');

    themeGrid.querySelectorAll('.theme-choice-btn').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });
}

function applyTheme(themeKey) {
    localStorage.setItem('pokedex_theme', themeKey);
    activeTheme = themeKey;
    const root = document.documentElement;
    const labelEl = document.getElementById('active-theme-label');

    if (themeKey === 'default') {
        root.style.setProperty('--frame-tint', 'rgba(220, 10, 45, 0.82)');
        root.style.setProperty('--frame-border', '#8b0016');
        root.style.setProperty('--poke-theme-color', '#4ade80');
        root.style.setProperty('--main-bg-image', "url('bakgrunn.jpg')");
        root.style.setProperty('--frame-bg-image', "url('ramme-bakgrunn.jpg')");
        labelEl.textContent = 'THEME: DEFAULT';
    } else {
        const color = typeColors[themeKey];
        root.style.setProperty('--frame-tint', hexToRgba(color, 0.82));
        root.style.setProperty('--frame-border', color);
        root.style.setProperty('--poke-theme-color', color);
        root.style.setProperty('--main-bg-image', `url('Pictures/background_${themeKey}.jpg')`);
        root.style.setProperty('--frame-bg-image', `url('Pictures/banner_${themeKey}.jpg')`);
        labelEl.textContent = `THEME: ${toPixelUpper(themeKey)}`;
    }
}

const settingsModal = document.getElementById('settings-modal');
document.getElementById('settings-btn').addEventListener('click', () => {
    settingsModal.classList.remove('hidden');
});
document.getElementById('close-settings-btn').addEventListener('click', () => {
    settingsModal.classList.add('hidden');
});
settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.classList.add('hidden');
});

document.getElementById('bg-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        document.documentElement.style.setProperty('--main-bg-image', `url('${ev.target.result}')`);
    };
    reader.readAsDataURL(file);
});

document.getElementById('frame-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        document.documentElement.style.setProperty('--frame-bg-image', `url('${ev.target.result}')`);
    };
    reader.readAsDataURL(file);
});

// --- PARTY BUILDER ---
let party = JSON.parse(localStorage.getItem('pokedex_party') || '[]');

// Held Items with real stat/battle boosts
const heldItems = [
    { id: 'none', name: 'NONE', effect: 'No held item bonus.' },
    { id: 'leftovers', name: 'LEFTOVERS', effect: 'Restores 1/16 HP every turn.', statMult: { hp: 1.06 } },
    { id: 'choice-band', name: 'CHOICE BAND', effect: 'Boosts Attack by 1.5x (locks move).', statMult: { attack: 1.5 } },
    { id: 'choice-specs', name: 'CHOICE SPECS', effect: 'Boosts Sp. Atk by 1.5x (locks move).', statMult: { 'special-attack': 1.5 } },
    { id: 'choice-scarf', name: 'CHOICE SCARF', effect: 'Boosts Speed by 1.5x (locks move).', statMult: { speed: 1.5 } },
    { id: 'life-orb', name: 'LIFE ORB', effect: 'Boosts move power by 1.3x (10% recoil).', statMult: { attack: 1.3, 'special-attack': 1.3 } },
    { id: 'assault-vest', name: 'ASSAULT VEST', effect: 'Boosts Sp. Def by 1.5x (attack moves only).', statMult: { 'special-defense': 1.5 } },
    { id: 'eviolite', name: 'EVIOLITE', effect: 'Boosts Def & Sp. Def by 1.5x (unevolved).', statMult: { defense: 1.5, 'special-defense': 1.5 } },
    { id: 'rocky-helmet', name: 'ROCKY HELMET', effect: 'Damages contact attackers.', statMult: { defense: 1.1 } },
    { id: 'focus-sash', name: 'FOCUS SASH', effect: 'Survives a 1-hit KO from full HP.' },
    { id: 'muscle-band', name: 'MUSCLE BAND', effect: 'Physical moves +10% power.', statMult: { attack: 1.1 } },
    { id: 'wise-glasses', name: 'WISE GLASSES', effect: 'Special moves +10% power.', statMult: { 'special-attack': 1.1 } }
];

// Common Competitive Natures (+10% / -10%)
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

// Defensive Type Weakness Chart (attacking type -> defending type -> multiplier)
const typeWeaknesses = {
    normal: ['fighting'],
    fire: ['water', 'ground', 'rock'],
    water: ['electric', 'grass'],
    electric: ['ground'],
    grass: ['fire', 'ice', 'poison', 'flying', 'bug'],
    ice: ['fire', 'fighting', 'rock', 'steel'],
    fighting: ['flying', 'psychic', 'fairy'],
    poison: ['ground', 'psychic'],
    ground: ['water', 'grass', 'ice'],
    flying: ['electric', 'ice', 'rock'],
    psychic: ['bug', 'ghost', 'dark'],
    bug: ['fire', 'flying', 'rock'],
    rock: ['water', 'grass', 'fighting', 'ground', 'steel'],
    ghost: ['ghost', 'dark'],
    dragon: ['ice', 'dragon', 'fairy'],
    dark: ['fighting', 'bug', 'fairy'],
    steel: ['fire', 'fighting', 'ground'],
    fairy: ['poison', 'steel']
};

function saveParty() {
    localStorage.setItem('pokedex_party', JSON.stringify(party));
    document.getElementById('party-count').textContent = party.length;
}

// Calculate effective stat at a given level with Nature & Held Item
function calcPartyStat(base, statName, level, natureName, itemId) {
    const iv = 15;
    let val = statName === 'hp'
        ? Math.floor(((2 * base + iv) * level) / 100) + level + 10
        : Math.floor(((2 * base + iv) * level) / 100) + 5;

    const nature = natures.find(n => n.name === natureName);
    if (nature) {
        if (nature.up === statName) val = Math.floor(val * 1.1);
        if (nature.down === statName) val = Math.floor(val * 0.9);
    }

    const item = heldItems.find(i => i.id === itemId);
    if (item && item.statMult && item.statMult[statName]) {
        val = Math.floor(val * item.statMult[statName]);
    }
    return val;
}

// Add currently viewed Pokémon to the party
async function addCurrentPokemonToParty() {
    if (!currentPokemonId) return;
    if (party.length >= 6) {
        alert('Your party is already full (6/6)! Remove a Pokémon in the PARTY tab first.');
        return;
    }

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${currentPokemonId}`);
    const data = await res.json();

    const availableMoves = data.moves.map(m => toPixelUpper(m.move.name.replace(/-/g, ' ')));
    const uniqueMoves = [...new Set(availableMoves)].sort();

    const statsObj = {};
    data.stats.forEach(s => {
        statsObj[s.stat.name] = s.base_stat;
    });

    party.push({
        uid: Date.now() + Math.random(),
        id: data.id,
        name: data.name,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
        types: data.types.map(t => t.type.name),
        baseStats: statsObj,
        availableMoves: uniqueMoves.length ? uniqueMoves : ['STRUGGLE'],
        level: 50,
        moveCount: 4, // User can toggle between 4 and 6
        selectedMoves: uniqueMoves.slice(0, 4),
        item: 'none',
        nature: 'HARDY (NEUTRAL)'
    });

    saveParty();
    const btn = document.getElementById('btn-add-party');
    btn.textContent = 'ADDED!';
    setTimeout(() => { btn.textContent = '+ PARTY'; }, 900);

    if (!document.getElementById('party-panel').classList.contains('hidden')) {
        renderParty();
    }
}

// Render the Party Builder UI + Strength Calculator
function renderParty() {
    const grid = document.getElementById('party-slots-grid');
    saveParty();

    // Calculate Team Summary
    let totalEffectiveStats = 0;
    let totalLevels = 0;
    const coverageSet = new Set();
    const weaknessCounts = {};

    party.forEach(member => {
        totalLevels += member.level;
        member.types.forEach(t => {
            coverageSet.add(t);
            (typeWeaknesses[t] || []).forEach(w => {
                weaknessCounts[w] = (weaknessCounts[w] || 0) + 1;
            });
        });

        Object.keys(member.baseStats).forEach(statKey => {
            totalEffectiveStats += calcPartyStat(
                member.baseStats[statKey],
                statKey,
                member.level,
                member.nature,
                member.item
            );
        });
    });

    const avgLevel = party.length ? Math.round(totalLevels / party.length) : 0;
    const maxExpected = 6 * 1250; // Rough benchmark for a strong Lv.100 team
    const coverageBonus = Math.min(15, coverageSet.size * 1.8);
    const rawScore = party.length ? Math.round(Math.min(100, (totalEffectiveStats / maxExpected) * 85 + coverageBonus)) : 0;

    let tier = 'EMPTY';
    if (party.length) {
        if (rawScore >= 85) tier = 'S-TIER (CHAMPION)';
        else if (rawScore >= 68) tier = 'A-TIER (ELITE FOUR)';
        else if (rawScore >= 50) tier = 'B-TIER (GYM LEADER)';
        else if (rawScore >= 30) tier = 'C-TIER (ADVENTURER)';
        else tier = 'D-TIER (ROOKIE)';
    }

    document.getElementById('team-rating').textContent = `${rawScore} / 100`;
    document.getElementById('team-tier').textContent = tier;
    document.getElementById('team-avg-lvl').textContent = `LV. ${avgLevel}`;
    document.getElementById('team-total-stats').textContent = `${totalEffectiveStats} TOTAL PWR`;

    document.getElementById('team-coverage').innerHTML = coverageSet.size
        ? [...coverageSet].map(t => `<span class="mini-type-badge" style="background:${typeColors[t] || '#555'}">${toPixelUpper(t)}</span>`).join('')
        : '<span class="summary-sub">NONE</span>';

    const topWeaknesses = Object.entries(weaknessCounts)
        .filter(([, count]) => count >= 2)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);

    document.getElementById('team-weaknesses').innerHTML = topWeaknesses.length
        ? topWeaknesses.map(([t, c]) => `<span class="mini-type-badge" style="background:${typeColors[t] || '#555'}">${toPixelUpper(t)} ×${c}</span>`).join('')
        : '<span class="summary-sub">BALANCED!</span>';

    // Render all 6 slots
    let slotsHtml = '';
    for (let i = 0; i < 6; i++) {
        const m = party[i];
        if (!m) {
            slotsHtml += `
                <div class="party-slot empty-slot">
                    SLOT ${i + 1} EMPTY<br>
                    OPEN ANY POKÉMON &amp; CLICK<br>
                    <strong>+ PARTY</strong>
                </div>
            `;
            continue;
        }

        const itemObj = heldItems.find(it => it.id === m.item) || heldItems[0];
        const hp = calcPartyStat(m.baseStats.hp, 'hp', m.level, m.nature, m.item);
        const atk = calcPartyStat(m.baseStats.attack, 'attack', m.level, m.nature, m.item);
        const def = calcPartyStat(m.baseStats.defense, 'defense', m.level, m.nature, m.item);
        const spa = calcPartyStat(m.baseStats['special-attack'], 'special-attack', m.level, m.nature, m.item);
        const spd = calcPartyStat(m.baseStats['special-defense'], 'special-defense', m.level, m.nature, m.item);
        const spe = calcPartyStat(m.baseStats.speed, 'speed', m.level, m.nature, m.item);

        // Ensure selectedMoves array matches moveCount (4 or 6)
        while (m.selectedMoves.length < m.moveCount) m.selectedMoves.push('');

        const moveSelectsHtml = Array.from({ length: m.moveCount }).map((_, idx) => `
            <select onchange="updatePartyMove(${i}, ${idx}, this.value)">
                <option value="">-- MOVE ${idx + 1} --</option>
                ${m.availableMoves.map(mv => `<option value="${mv}" ${m.selectedMoves[idx] === mv ? 'selected' : ''}>${mv}</option>`).join('')}
            </select>
        `).join('');

        slotsHtml += `
            <div class="party-slot">
                <div class="slot-top">
                    <div class="slot-identity">
                        <img src="${m.sprite}" alt="${toPixelUpper(m.name)}">
                        <div>
                            <div class="slot-name">#${String(m.id).padStart(3, '0')} ${toPixelUpper(m.name)}</div>
                            <div class="coverage-badges">
                                ${m.types.map(t => `<span class="mini-type-badge" style="background:${typeColors[t] || '#555'}">${toPixelUpper(t)}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                    <button class="slot-remove-btn" onclick="removePartyMember(${i})" title="Remove">✕</button>
                </div>

                <div class="slot-controls-row">
                    <div class="slot-field">
                        <label>LEVEL (1-100)</label>
                        <input type="number" min="1" max="100" value="${m.level}" onchange="updatePartyField(${i}, 'level', this.value)">
                    </div>
                    <div class="slot-field">
                        <label>HELD ITEM</label>
                        <select onchange="updatePartyField(${i}, 'item', this.value)">
                            ${heldItems.map(it => `<option value="${it.id}" ${m.item === it.id ? 'selected' : ''}>${it.name}</option>`).join('')}
                        </select>
                    </div>
                </div>

                <div class="slot-field">
                    <label>NATURE</label>
                    <select onchange="updatePartyField(${i}, 'nature', this.value)">
                        ${natures.map(n => `<option value="${n.name}" ${m.nature === n.name ? 'selected' : ''}>${n.name}</option>`).join('')}
                    </select>
                </div>

                <div class="slot-stats-bar">
                    <span>HP:${hp}</span>
                    <span>ATK:${atk}</span>
                    <span>DEF:${def}</span>
                    <span>SPA:${spa}</span>
                    <span>SPD:${spd}</span>
                    <span>SPE:${spe}</span>
                </div>

                <div class="slot-item-note">ITEM: ${toPixelUpper(itemObj.effect)}</div>

                <div class="slot-moves-header">
                    <span>MOVES (${m.moveCount})</span>
                    <button class="move-count-toggle" onclick="toggleMoveCount(${i})">
                        SWITCH TO ${m.moveCount === 4 ? '6' : '4'} MOVES
                    </button>
                </div>
                <div class="slot-moves-grid">${moveSelectsHtml}</div>
            </div>
        `;
    }

    grid.innerHTML = slotsHtml;
}

// Party State Updaters
window.removePartyMember = (index) => {
    party.splice(index, 1);
    renderParty();
};

window.updatePartyField = (index, field, value) => {
    if (field === 'level') {
        party[index].level = Math.max(1, Math.min(100, Number(value) || 1));
    } else {
        party[index][field] = value;
    }
    renderParty();
};

window.updatePartyMove = (memberIdx, moveIdx, value) => {
    party[memberIdx].selectedMoves[moveIdx] = value;
    saveParty();
};

window.toggleMoveCount = (index) => {
    party[index].moveCount = party[index].moveCount === 4 ? 6 : 4;
    party[index].selectedMoves = party[index].selectedMoves.slice(0, party[index].moveCount);
    renderParty();
};

// Open / Close Party Builder View
const partyPanel = document.getElementById('party-panel');
const gridSectionEl = document.getElementById('grid-section');

function togglePartyView(forceOpen) {
    const willOpen = forceOpen !== undefined ? forceOpen : partyPanel.classList.contains('hidden');
    if (willOpen) {
        gridSectionEl.classList.add('hidden');
        inspectorEl.classList.add('hidden');
        mainWrapper.classList.remove('inspector-open');
        partyPanel.classList.remove('hidden');
        renderParty();
    } else {
        partyPanel.classList.add('hidden');
        gridSectionEl.classList.remove('hidden');
        if (currentPokemonId) {
            mainWrapper.classList.add('inspector-open');
            inspectorEl.classList.remove('hidden');
        }
    }
}

document.getElementById('party-btn').addEventListener('click', () => {
    window.location.href = 'party.html';
});
document.getElementById('close-party-btn').addEventListener('click', () => togglePartyView(false));
document.getElementById('clear-party-btn').addEventListener('click', () => {
    if (confirm('Clear your entire Pokémon party?')) {
        party = [];
        renderParty();
    }
});
document.getElementById('btn-add-party').addEventListener('click', addCurrentPokemonToParty);

// Initialize party count badge on load
saveParty();
// Initialize
const savedTheme = localStorage.getItem('pokedex_theme') || 'default';
applyTheme(savedTheme);
initThemeButtons();
loadRegion('kanto');