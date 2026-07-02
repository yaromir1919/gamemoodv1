const GAME_DATABASE = [
    { name: "Minecraft", cat: "Sandbox", desc: "Build, survive, and explore block-based infinite configurations." },
    { name: "Roblox", cat: "Sandbox", desc: "An expansive user-generated gaming ecosystem and creation tool." },
    { name: "Fortnite", cat: "Battle Royale", desc: "Drop into intense tactical building and multi-tier survival matches." },
    { name: "Brawl Stars", cat: "Competitive", desc: "Fast-paced mobile team brawling with real-time objective capture." },
    { name: "Rocket League", cat: "Competitive", desc: "High-octane physics soccer engine powered by rocket vehicles." },
    { name: "Valorant", cat: "Competitive", desc: "Tactical 5v5 precision gunplay integrated with distinct character skills." },
    { name: "GTA V", cat: "Sandbox", desc: "Open-world crime enterprise simulator set across massive city landscapes." },
    { name: "Terraria", cat: "RPG / Survival", desc: "Dig, fight, build, and explore deep 2D action sandbox environments." },
    { name: "League of Legends", cat: "Competitive", desc: "Strategic multiplayer online battle arena team platform." },
    
    // --- Sandbox ---
    { name: "Garry's Mod", cat: "Sandbox", desc: "A physics sandbox with no predefined aims or goals." },
    { name: "The Sims 4", cat: "Sandbox", desc: "Control virtual people in a life simulation world." },
    { name: "Animal Crossing: New Horizons", cat: "Sandbox", desc: "Escape to a deserted island and create your own paradise." },
    { name: "Cities: Skylines II", cat: "Sandbox", desc: "Raise a city from the ground up and transform it into a metropolis." },
    { name: "Teardown", cat: "Sandbox", desc: "Plan the perfect heist using creative problem solving and brute force." },
    { name: "Scrap Mechanic", cat: "Sandbox", desc: "Build machine vehicles and interactive structures." },
    { name: "No Man's Sky", cat: "Sandbox", desc: "An infinite procedurally generated universe to explore." },
    { name: "BeamNG.drive", cat: "Sandbox", desc: "A realistic, immersive driving game offering near-limitless possibilities." },
    { name: "Kerbal Space Program", cat: "Sandbox", desc: "Build spacecraft and fly them in a realistic physics simulation." },
    { name: "Planet Coaster", cat: "Sandbox", desc: "Design and build the ultimate coaster park empire." },
    { name: "Universe Sandbox", cat: "Sandbox", desc: "A physics-based space simulator that lets you create and destroy." },
    { name: "People Playground", cat: "Sandbox", desc: "Shoot, stab, burn, poison, or tear ragdolls apart in a large open space." },
    { name: "Besiege", cat: "Sandbox", desc: "A physics construction game where you build medieval siege engines." },
    { name: "Satisfactory", cat: "Sandbox", desc: "An open-world first-person factory building game with a dash of exploration." },
    { name: "Factorio", cat: "Sandbox", desc: "Build and maintain automated factories to produce items of increasing complexity." },
    { name: "Space Engineers", cat: "Sandbox", desc: "A voxel-based sandbox game about engineering, construction, and space survival." },
    { name: "Astroneer", cat: "Sandbox", desc: "Explore and reshape distant worlds with your friends." },
    { name: "Hydroneer", cat: "Sandbox", desc: "A mining sandbox where you build massive mining rigs and operating bases." },
    { name: "Medieval Engineers", cat: "Sandbox", desc: "A sandbox game about engineering, construction and maintenance of architectural works." },
    { name: "Eco", cat: "Sandbox", desc: "Build a civilization with resources from a simulated ecosystem where your actions matter." },
    { name: "Trove", cat: "Sandbox", desc: "Thirsting for adventure? Grab your friends and set off in this voxel RPG." },
    { name: "Core Keeper", cat: "Sandbox", desc: "Explore an endless cavern of creatures, relics and resources in a mining adventure." },
    { name: "Enshrouded", cat: "Sandbox", desc: "Survive and reclaim a kingdom lost to a corrupting fog." },
    { name: "Palworld", cat: "Sandbox", desc: "Fight, farm, build and work alongside mysterious creatures called Pals." },
    { name: "Lego Worlds", cat: "Sandbox", desc: "An open environment of procedurally-generated worlds made entirely of LEGO bricks." },

    // --- Battle Royale ---
    { name: "PUBG: Battlegrounds", cat: "Battle Royale", desc: "The pioneer of modern tactical 100-player battle royale formats." },
    { name: "Apex Legends", cat: "Battle Royale", desc: "Fast-paced squad battle royale with distinct heroic legends." },
    { name: "Call of Duty: Warzone", cat: "Battle Royale", desc: "Massive combat arena featuring gritty, high-tier gunplay." },
    { name: "Fall Guys", cat: "Battle Royale", desc: "Free, cross-platform obstacle course party battle royale." },
    { name: "Naraka: Bladepoint", cat: "Battle Royale", desc: "An action battle royale offering mythical martial arts clashes." },
    { name: "Super Animal Royale", cat: "Battle Royale", desc: "A 64-player, top-down 2D battle royale featuring armed woodland animals." },
    { name: "Realm Royale Reforged", cat: "Battle Royale", desc: "Choose your class, forge legendary weapons, and avoid turning into a chicken." },
    { name: "Cuisine Royale (CRSED)", cat: "Battle Royale", desc: "An brutal online shooter with kitchen utensils and dark magic." },
    { name: "Farlight 84", cat: "Battle Royale", desc: "A hero shooter battle royale with vehicles, jetpacks, and neon aesthetics." },
    { name: "Vampire: The Masquerade - Bloodhunt", cat: "Battle Royale", desc: "A free-to-play battle royale set in Prague consumed by a vampire war." },
    { name: "Z1 Battle Royale", cat: "Battle Royale", desc: "The highly competitive arcade action shooter that started it all." },
    { name: "My Hero Ultra Rumble", cat: "Battle Royale", desc: "Leap into the fray with your fellow heroes and villains in 3-player squads." },
    { name: "Pac-Man 99", cat: "Battle Royale", desc: "Chomp dots and survive against 98 other classic arcade opponents." },
    { name: "Tetris 99", cat: "Battle Royale", desc: "Clear lines and target rivals until you're the last puzzle stack standing." },
    { name: "Spellbreak", cat: "Battle Royale", desc: "Unleash your inner battlemage in elemental spellcraft skirmishes." },
    { name: "Ring of Elysium", cat: "Battle Royale", desc: "Escape natural disasters in various extreme climate battlefields." },
    { name: "Knockout City", cat: "Battle Royale", desc: "Team up and duke it out with rival crews in epic dodgeball battles." },
    { name: "H1Z1 King of the Kill", cat: "Battle Royale", desc: "A fast-paced, competitive fight to the death game mode." },
    { name: "Garena Free Fire", cat: "Battle Royale", desc: "A popular mobile-first survival shooter with short, intense rounds." },
    { name: "Rules of Survival", cat: "Battle Royale", desc: "Massive scale mobile battle royale with up to 300 players." },
    { name: "Cyber Hunter", cat: "Battle Royale", desc: "An open-world sci-fi mobile gaming experience featuring survival mechanics." },
    { name: "Creative Destruction", cat: "Battle Royale", desc: "A sandbox survival mobile game featuring building mechanics." },
    { name: "Population: ONE", cat: "Battle Royale", desc: "Climb anything, fly anywhere virtual reality battle royale platform." },
    { name: "Hunt: Showdown", cat: "Battle Royale", desc: "Tactical, high-stakes PvPvE first-person shooter in Louisiana bayous." },
    { name: "The Cycle: Frontier", cat: "Battle Royale", desc: "High-stakes extraction shooter on an alien world." },

    // --- Competitive ---
    { name: "Counter-Strike 2", cat: "Competitive", desc: "The premier competitive tactical shooter experience." },
    { name: "Dota 2", cat: "Competitive", desc: "Deep strategy, legendary heroes, and intense MOBA team fights." },
    { name: "Overwatch 2", cat: "Competitive", desc: "Bright, fast-paced 5v5 team hero objective battles." },
    { name: "Rainbow Six Siege", cat: "Competitive", desc: "Destructible tactical environment close-quarters shooter." },
    { name: "Dead by Daylight", cat: "Competitive", desc: "4v1 asymmetrical competitive horror survival match platform." },
    { name: "Team Fortress 2", cat: "Competitive", desc: "The classic class-based multiplayer objective team shooter." },
    { name: "Street Fighter 6", cat: "Competitive", desc: "The next evolution of fighting games and tournament brawling." },
    { name: "Tekken 8", cat: "Competitive", desc: "High-intensity 3D fighting action with legendary martial artists." },
    { name: "Guilty Gear -Strive-", cat: "Competitive", desc: "High-octane 2D anime-style competitive fighting game mechanics." },
    { name: "Super Smash Bros. Ultimate", cat: "Competitive", desc: "The ultimate crossover platform fighter tournament experience." },
    { name: "Rocket League Sideswipe", cat: "Competitive", desc: "Fast-paced mobile 2D reimagining of classic vehicular sports." },
    { name: "Overwatch", cat: "Competitive", desc: "The original award-winning 6v6 class-based arena hero shooter." },
    { name: "Halo Infinite", cat: "Competitive", desc: "Return of the legendary arena shooter experience and Master Chief." },
    { name: "Apex Legends Mobile", cat: "Competitive", desc: "Handheld custom-tuned version of the famous hero battle royale." },
    { name: "Smite", cat: "Competitive", desc: "Third-person action MOBA putting you directly in control of ancient gods." },
    { name: "Paladins", cat: "Competitive", desc: "Fantasy team-based objective champion arena shooter." },
    { name: "Teamfight Tactics", cat: "Competitive", desc: "Auto-chess round strategy drafting platform from League of Legends." },
    { name: "Hearthstone", cat: "Competitive", desc: "Fast-paced strategic digital collectible card game engine." },
    { name: "Magic: The Gathering Arena", cat: "Competitive", desc: "Digital platform for the world's premier strategy card game." },
    { name: "Legends of Runeterra", cat: "Competitive", desc: "Skill-based strategic card dueling in the League of Legends world." },
    { name: "For Honor", cat: "Competitive", desc: "Art-of-battle third person melee action across knights, vikings, and samurais." },
    { name: "Chivalry 2", cat: "Competitive", desc: "Massive 64-player cinematic medieval battlefield hack and slash." },
    { name: "Splitgate", cat: "Competitive", desc: "Fast-paced sci-fi arena shooter utilizing user-spawned portals." },
    { name: "Quake Champions", cat: "Competitive", desc: "Fast-paced skill-based arena twitch FPS shooter classic return." },
    { name: "Deadlock", cat: "Competitive", desc: "Valve's experimental 6v6 hero-based third-person tactical lane battle engine." },

    // --- RPG / Survival ---
    { name: "Elden Ring", cat: "RPG / Survival", desc: "A massive dark fantasy open world action RPG adventure." },
    { name: "Cyberpunk 2077", cat: "RPG / Survival", desc: "An open-world action-adventure RPG set in futuristic Night City." },
    { name: "The Witcher 3", cat: "RPG / Survival", desc: "Story-driven open world RPG following monster hunter Geralt." },
    { name: "Baldur's Gate 3", cat: "RPG / Survival", desc: "Deep party-based D&D turn-based story adventure RPG." },
    { name: "Rust", cat: "RPG / Survival", desc: "Brutal, multiplayer-only hardcore base building survival open world." },
    { name: "ARK: Survival Ascended", cat: "RPG / Survival", desc: "Tame, breed, and battle dinosaurs in an untamed ecosystem." },
    { name: "Valheim", cat: "RPG / Survival", desc: "Viking-themed coop survival exploration sandbox realm." },
    { name: "The Forest", cat: "RPG / Survival", desc: "Survive a plane crash in a deep forest infested with mutants." },
    { name: "Sons of the Forest", cat: "RPG / Survival", desc: "Return to a remote island to look for a missing billionaire." },
    { name: "Subnautica", cat: "RPG / Survival", desc: "Descend into the depths of an alien underwater world." },
    { name: "Don't Starve Together", cat: "RPG / Survival", desc: "Uncompromising wilderness survival game filled with science and magic." },
    { name: "Project Zomboid", cat: "RPG / Survival", desc: "The ultimate sandbox zombie survival simulator map." },
    { name: "DayZ", cat: "RPG / Survival", desc: "Hardcore post-soviet authentic open world zombie survival map." },
    { name: "Green Hell", cat: "RPG / Survival", desc: "Amazon rainforest simulator tracking physical and psychological status." },
    { name: "7 Days to Die", cat: "RPG / Survival", desc: "Voxel-based tower defense zombie crafting survival RPG combo." },
    { name: "Raft", cat: "RPG / Survival", desc: "Ocean survival trip building a floating home from debris." },
    { name: "Skyrim", cat: "RPG / Survival", desc: "The legendary open-world fantasy epic RPG from Bethesda." },
    { name: "Fallout 4", cat: "RPG / Survival", desc: "Post-nuclear wasteland open world crafting survival action RPG." },
    { name: "Starfield", cat: "RPG / Survival", desc: "The vast space exploration and ship customization story RPG." },
    { name: "Monster Hunter: World", cat: "RPG / Survival", desc: "Track, hunt, and craft gear from massive fantasy beasts." },
    { name: "Diablo IV", cat: "RPG / Survival", desc: "Dark isometric action loot-grind RPG tracking endless dungeons." },
    { name: "Path of Exile", cat: "RPG / Survival", desc: "Deep character custom tree complex action dark loot RPG." },
    { name: "World of Warcraft", cat: "RPG / Survival", desc: "The definitive massively multiplayer online fantasy RPG universe." },
    { name: "Genshin Impact", cat: "RPG / Survival", desc: "Open world anime action RPG with elemental party combinations." },
    { name: "The Long Dark", cat: "RPG / Survival", desc: "Thoughtful, exploration-survival experience in a frozen wilderness." }
];

const CITY_TIERS = [
    { name: "Village", multiplier: 1.0, cost: 0 },
    { name: "Town", multiplier: 1.5, cost: 3000 },
    { name: "City", multiplier: 2.2, cost: 15000 },
    { name: "Capital", multiplier: 3.5, cost: 75000 },
    { name: "Mega City", multiplier: 5.0, cost: 250000 }
];

const REWARDS = {
    biz: { lemonade: 1, coffee: 8, restaurant: 45, factory: 260 },
    emp: { intern: 3, cashier: 15, manager: 75, director: 400 }
};

let isLoginMode = true;
let currentUser = null;
let state = {};

// --- GAME ENGINE HEARTBEAT ---
setInterval(() => {
    if (!currentUser) return;
    
    let revenue = calculateMPS();
    state.money += revenue;
    
    checkQuests();
    checkAchievements();
    updateUI();
    saveData();
}, 1000);

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? "Account Login" : "Register Credentials";
    document.getElementById('main-auth-btn').innerText = isLoginMode ? "Log In" : "Register";
    document.getElementById('auth-toggle-text').innerText = isLoginMode ? "Don't have an account? Create one here." : "Already have an account? Login here.";
    document.getElementById('auth-error').innerText = "";
}

function handleAuth() {
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const errorEl = document.getElementById('auth-error');

    if (!user || !pass) { errorEl.innerText = "Please complete all inputs."; return; }
    let db = JSON.parse(localStorage.getItem('v10_accounts')) || {};

    if (isLoginMode) {
        if (db[user] && db[user].password === pass) { login(user, db[user].state); } 
        else { errorEl.innerText = "Access denied. Invalid credentials."; }
    } else {
        if (db[user]) { errorEl.innerText = "Account identity already claimed."; } 
        else {
            db[user] = {
                password: pass,
                state: {
                    username: user, money: 100, level: 1, xp: 0, city: "Village",
                    biz: { lemonade: 0, coffee: 0, restaurant: 0, factory: 0 },
                    emp: { intern: 0, cashier: 0, manager: 0, director: 0 },
                    favs: [], quests: [], achs: []
                }
            };
            localStorage.setItem('v10_accounts', JSON.stringify(db));
            alert("Account matrix generated!");
            login(user, db[user].state);
        }
    }
}

function login(user, cloudState) {
    currentUser = user;
    state = cloudState;
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    renderGameMood();
    updateUI();
}

function logout() {
    saveData(); currentUser = null; state = {};
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('auth-screen').classList.remove('hidden');
}

function saveData() {
    if (!currentUser) return;
    let db = JSON.parse(localStorage.getItem('v10_accounts')) || {};
    if(db[currentUser]) { db[currentUser].state = state; localStorage.setItem('v10_accounts', JSON.stringify(db)); }
}

// --- GAME CALCULATIONS ---
function calculateMPS() {
    let base = 0;
    for (let k in state.biz) base += (state.biz[k] * REWARDS.biz[k]);
    for (let k in state.emp) base += (state.emp[k] * REWARDS.emp[k]);
    let tier = CITY_TIERS.find(c => c.name === state.city);
    return base * (tier ? tier.multiplier : 1);
}

function addXP(amount) {
    state.xp += amount;
    let nextLvlThresh = state.level * 100;
    if(state.xp >= nextLvlThresh) {
        state.xp -= nextLvlThresh;
        state.level++;
        alert(`🎉 Level Up! You reached Level ${state.level}!`);
    }
}

function buyAsset(type, key, cost) {
    if (state.money >= cost) {
        state.money -= cost;
        state[type][key]++;
        addXP(type === 'biz' ? 10 : 15);
        updateUI();
    } else { alert("Insufficient funds to secure asset."); }
}

function purchaseCity(tierName, cost) {
    if(state.money >= cost) {
        state.money -= cost;
        state.city = tierName;
        addXP(50);
        updateUI();
    } else { alert("Insufficient funds for structural expansion."); }
}

// --- GAME MOOD ENGINE ---
function toggleFavorite(gameName) {
    let index = state.favs.indexOf(gameName);
    if(index > -1) { state.favs.splice(index, 1); } 
    else { state.favs.push(gameName); }
    renderGameMood();
    updateUI();
}

function renderGameMood() {
    const query = document.getElementById('gm-search').value.toLowerCase();
    const filter = document.getElementById('gm-filter').value;
    const container = document.getElementById('gamemood-results');
    container.innerHTML = "";

    let filtered = GAME_DATABASE.filter(g => {
        let mQuery = g.name.toLowerCase().includes(query);
        let mFilter = (filter === "All" || g.cat === filter);
        return mQuery && mFilter;
    });

    filtered.forEach(game => {
        let isFav = state.favs.includes(game.name);
        let div = document.createElement('div');
        div.className = "game-card";
        div.innerHTML = `
            <div>
                <strong>${game.name}</strong> <span class="badge">${game.cat}</span><br>
                <small style="color:var(--text-muted)">${game.desc}</small>
            </div>
            <button class="fav-btn ${isFav ? 'is-fav' : ''}" onclick="toggleFavorite('${game.name}')">
                ${isFav ? '★ Bookmarked' : '☆ Bookmark'}
            </button>
        `;
        container.appendChild(div);
    });
}

// --- QUESTS & ACHIEVEMENTS ---
const QUEST_LIST = [
    { id: 'q1', text: "Accumulate your first $1,000", check: s => s.money >= 1000, prize: 500 },
    { id: 'q2', text: "Assemble 5 Personnel Units", check: s => Object.values(s.emp).reduce((a,b)=>a+b,0) >= 5, prize: 1200 },
    { id: 'q3', text: "Achieve Level 3 Status", check: s => s.level >= 3, prize: 2500 }
];

function checkQuests() {
    QUEST_LIST.forEach(q => {
        if(!state.quests.includes(q.id) && q.check(state)) {
            state.quests.push(q.id);
            state.money += q.prize;
            alert(`🎯 Contract Completed: ${q.text}! Earned $${q.prize}`);
        }
    });
}

const ACHIEVEMENTS = [
    { id: 'a1', text: "First Capital Build", condition: s => Object.values(s.biz).some(v => v > 0) },
    { id: 'a2', text: "Corporate Master", condition: s => Object.values(s.biz).reduce((a,b)=>a+b,0) >= 10 },
    { id: 'a3', text: "Capital Millionaire", condition: s => s.money >= 1000000 },
    { id: 'a4', text: "Regional Developer", condition: s => s.city !== "Village" }
];

function checkAchievements() {
    ACHIEVEMENTS.forEach(a => {
        if(!state.achs.includes(a.id) && a.condition(state)) {
            state.achs.push(a.id);
        }
    });
}

// --- TAB SWITCHER ---
function switchTab(tabId) {
    ['profile', 'businesses', 'employees', 'city', 'quests', 'gamemood', 'admin'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.add('hidden');
        document.getElementById(`tab-btn-${t}`).classList.remove('active');
    });
    document.getElementById(`tab-${tabId}`).classList.remove('hidden');
    document.getElementById(`tab-btn-${tabId}`).classList.add('active');
}

// --- RENDERING MANAGEMENT ---
function updateUI() {
    if (!currentUser) return;

    document.getElementById('stat-username').innerText = state.username;
    document.getElementById('stat-money').innerText = Math.floor(state.money).toLocaleString();
    document.getElementById('stat-city').innerText = state.city;
    document.getElementById('stat-level').innerText = state.level;
    document.getElementById('stat-mps').innerText = calculateMPS().toFixed(1);
    document.getElementById('stat-xp-bar').style.width = `${(state.xp / (state.level * 100)) * 100}%`;

    document.getElementById('prof-user').innerText = state.username;
    document.getElementById('prof-lvl').innerText = state.level;
    document.getElementById('prof-xp').innerText = state.xp;
    document.getElementById('prof-mps').innerText = calculateMPS().toFixed(1);
    document.getElementById('prof-biz').innerText = Object.values(state.biz).reduce((a,b)=>a+b,0);
    document.getElementById('prof-staff').innerText = Object.values(state.emp).reduce((a,b)=>a+b,0);

    const favPanel = document.getElementById('profile-favorites');
    favPanel.innerHTML = state.favs.length ? state.favs.map(f => `<span class="badge" style="margin-right:5px;">${f}</span>`).join('') : "No bookmarks.";

    for(let k in state.biz) document.getElementById(`c-biz-${k}`).innerText = state.biz[k];
    for(let k in state.emp) document.getElementById(`c-emp-${k}`).innerText = state.emp[k];

    const achDiv = document.getElementById('achievements-list');
    achDiv.innerHTML = "";
    ACHIEVEMENTS.forEach(a => {
        let unlocked = state.achs.includes(a.id);
        achDiv.innerHTML += `<div class="badge ${unlocked ? 'unlocked' : ''}" style="text-align:center; padding: 8px;">${a.text} ${unlocked ? '✅' : '🔒'}</div>`;
    });

    document.getElementById('city-display-name').innerText = state.city;
    const cityContainer = document.getElementById('city-upgrades-container');
    cityContainer.innerHTML = "";
    
    CITY_TIERS.forEach(c => {
        if (c.cost === 0) return;
        let currentActive = state.city === c.name;
        let isPast = CITY_TIERS.findIndex(x=>x.name===state.city) >= CITY_TIERS.findIndex(x=>x.name===c.name);
        
        cityContainer.innerHTML += `
            <div class="item-row">
                <div><strong>${c.name} Expansion</strong><br><small>Multiplier: x${c.multiplier} | Cost: $${c.cost.toLocaleString()}</small></div>
                <button ${isPast ? 'disabled' : ''} onclick="purchaseCity('${c.name}', ${c.cost})">
                    ${currentActive ? 'Current Region' : (isPast ? 'Unlocked' : 'Upgrade Zone')}
                </button>
            </div>
        `;
    });

    const qContainer = document.getElementById('quests-container');
    qContainer.innerHTML = "";
    QUEST_LIST.forEach(q => {
        let done = state.quests.includes(q.id);
        qContainer.innerHTML += `
            <div class="item-row" style="opacity: ${done ? 0.5 : 1}">
                <div><strong>${q.text}</strong><br><small>Bonus Reward: +$${q.prize}</small></div>
                <span style="font-weight:bold; color:${done ? 'var(--accent-color)' : '#ffa500'}">${done ? '✓ Complete' : '⏰ Active'}</span>
            </div>
        `;
    });
}

// --- ADMIN COMMAND SYSTEM ---
function printToTerminal(text, color = "#fff") {
    const terminal = document.getElementById('admin-terminal');
    terminal.innerHTML += `<br><span style="color: ${color}">${text}</span>`;
    terminal.scrollTop = terminal.scrollHeight;
}

function executeAdminCommand() {
    const inputEl = document.getElementById('admin-input');
    const fullCommand = inputEl.value.trim();
    inputEl.value = "";

    if (!fullCommand) return;

    printToTerminal(`> ${fullCommand}`, "#aaa");

    const parts = fullCommand.split(" ");
    const cmd = parts[0].toLowerCase();
    const arg = parts[1];

    if (!currentUser) {
        printToTerminal("ERROR: You must be logged in to execute commands.", "#ff4444");
        return;
    }

    switch(cmd) {
        case '/money':
            if (!arg || isNaN(arg)) {
                printToTerminal("USAGE: /money [number]", "#ff4444");
            } else {
                state.money = parseFloat(arg);
                printToTerminal(`SUCCESS: Balance adjusted to $${parseInt(arg).toLocaleString()}`, "#00ff88");
                updateUI();
            }
            break;

        case '/employees':
            if (!arg || isNaN(arg)) {
                printToTerminal("USAGE: /employees [number]", "#ff4444");
            } else {
                let amount = parseInt(arg);
                for (let role in state.emp) {
                    state.emp[role] += amount;
                }
                printToTerminal(`SUCCESS: Added +${amount} to all personnel rows.`, "#00ff88");
                updateUI();
            }
            break;

        case '/users':
            let db = JSON.parse(localStorage.getItem('v10_accounts')) || {};
            let userKeys = Object.keys(db);
            
            if (userKeys.length === 0) {
                printToTerminal("No accounts found inside localized storage partitions.", "#ffaa00");
            } else {
                printToTerminal("--- ACCOUNT REGISTRY ---", "#00d2ff");
                userKeys.forEach(userKey => {
                    let pin = db[userKey].password;
                    printToTerminal(`👤 User: ${userKey} | 🔑 Pass: ${pin}`, "#00d2ff");
                });
            }
            break;

        case '/clear':
            document.getElementById('admin-terminal').innerHTML = "Console cleared. Awaiting instructions...";
            break;

        default:
            printToTerminal(`Unknown command structure.`, "#ff4444");
            break;
    }
    saveData();
}