// Monte Carlo simulation of the Cat Clinic economy. It runs the real rules found in index.html.
// Usage: node tools/simulate.js [games per combination] [output.json]
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const H = 3600000, MIN = 60000, DAY = 24 * H, CHECKS = [7, 15, 30, 60, 90, 180];

function engine() {
    const lines = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').split('\n');
    const at = x => { const i = lines.findIndex(l => l.startsWith(x)); if (i < 0) throw Error('Missing: ' + x); return i; };
    const shuffleAt = at('function shuffle(a, r)');
    return new Function('const H = 3600000;' + lines.slice(at('const int = ')).slice(0, 1) + '\n' + lines.slice(shuffleAt, shuffleAt + 4).join('\n') + '\n' +
        lines.slice(at('const CONFIG = {') - 1, at('// Persistence and validation')).join('\n') +
        '\nreturn { CONFIG, catalog, fresh, rand, spawn, admit, treat, discharge, reconcile, buy, upgrade, equip, allowed, capacity, waiting, active, ward, patientsIn, pet, fillBowl, buyFood, packPrice, inBowls, family, likes };')();
}

const PROFILES = {
    occasionale: { hours: [20.5], minutes: [20, 20] },
    regolare: { hours: [8, 14, 21], minutes: [10, 20] },
    assiduo: { hours: [8, 11.5, 15, 18.5, 22], minutes: [20, 20] },
    irregolare: { hours: [9, 13, 18, 21.5], minutes: [3, 20], skip: .5 },
    assenze: { hours: [8, 14, 21], minutes: [10, 20], gaps: [1, 2, 3] },
};
const BASE = { food: 'mista', plan: 'equilibrato', window: 24 };
const SCENARIOS = [
    ...Object.keys(PROFILES).map(profile => ({ name: profile, profile })),
    ...['occasionale', 'regolare', 'assiduo'].map(profile => ({ name: profile + ' · finestra 12 h', profile, window: 12 })),
    { name: 'irregolare · finestra 12 h', profile: 'irregolare', window: 12 },
    { name: 'assenze · finestra 12 h', profile: 'assenze', window: 12 },
    ...['basic', 'premium', 'deluxe'].map(food => ({ name: 'regolare · solo ' + food, profile: 'regolare', food })),
    ...['occasionale', 'regolare', 'assiduo'].map(profile => ({ name: profile + ' · senza cibo', profile, food: 'nessuna' })),
    { name: 'occasionale · solo basic', profile: 'occasionale', food: 'basic' },
    { name: 'occasionale · solo deluxe', profile: 'occasionale', food: 'deluxe' },
    ...['spende tutto', 'negozio', 'ampliamenti', 'collezione'].map(plan => ({ name: 'regolare · ' + plan, profile: 'regolare', plan })),
    { name: 'occasionale · spende tutto', profile: 'occasionale', plan: 'spende tutto', food: 'deluxe' },
].map(x => ({ ...BASE, ...x }));

function play(E, sc, seed, days) {
    const { CONFIG, catalog } = E, S = 1000, p = PROFILES[sc.profile];
    CONFIG.window = sc.window * H;
    // Player choices use their own generator, so that they never touch the game's one.
    let r = (seed ^ 0x9e3779b9) >>> 0;
    const rnd = () => { r = (r + 0x6d2b79f5) >>> 0; let x = Math.imul(r ^ r >>> 15, 1 | r); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    const s = E.fresh(0, seed), log = { earned: 0, petted: 0, cc: 0, spent: 0, ccSpent: 0, food: 0, cured: 0, curedWild: 0, earnedWild: 0, minGarden: 9, punctual: 0, late: 0, items: 0, maxStay: 0, minutes: 0, stuck: 0, idle: 0, minCoins: s.coins };
    const levels = [0], out = [];
    const pay = (key, before, ccBefore = s.cc) => { log[key] += before - s.coins; log.ccSpent += ccBefore - s.cc; log.minCoins = Math.min(log.minCoins, s.coins, s.cc); };
    const nextLevel = () => CONFIG.levels[s.level];
    const wanted = () => catalog.map((c, i) => [i, c]).filter(([i, c]) => !s.inventory.includes(i) && c[1] <= s.level).sort((a, b) => a[1][2] - b[1][2]);
    const missing = i => [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29].some(c => !s.seen.includes(c) && E.likes(c) === E.family(i));

    function shop() {
        for (;;) {
            const u = nextLevel(), up = u && s.coins >= u[0] && s.cc >= u[1];
            const c = s.coins, cc = s.cc, all = wanted(), can = all.filter(([, x]) => s.coins >= x[2] && s.cc >= (x[4] || 0));
            const buyItem = i => { E.buy(s, i); log.items++; pay('spent', c, cc); };
            if (sc.plan === 'ampliamenti' && u) { if (!up) return; }
            if (sc.plan === 'collezione') { const pick = can.find(([i]) => missing(i)); if (pick) { buyItem(pick[0]); continue; } }
            if (sc.plan === 'negozio' && can.length) { buyItem(can[0][0]); continue; }
            if (up) { E.upgrade(s); levels.push(s.savedAt); pay('spent', c, cc); continue; }
            // A balanced player keeps the coins for an upgrade that is close, and the Cat Coin for upgrades first.
            const close = u && sc.plan === 'equilibrato' && s.cc >= .75 * u[1];
            const pick = can.find(([, x]) => (sc.plan === 'spende tutto' || s.coins - x[2] >= (close ? u[0] : 50)) && !(u && x[4] && s.cc - x[4] < u[1] * .5));
            if (!pick) break;
            buyItem(pick[0]);
        }
        if (sc.plan === 'spende tutto') while (sc.food !== 'basic' && s.coins >= 50) { const c = s.coins; if (!E.buyFood(s, s.coins >= 150 ? 2 : 0)) break; pay('food', c); }
        // Show the objects that can attract the cats still missing.
        for (let j = 0; j < 6; j++) {
            if (j !== 3 || s.level >= 5) {
                const mine = s.inventory.filter(i => E.allowed(s, i, j) && (!s.slots.includes(i) || s.slots[j] === i));
                const pick = mine.find(missing) ?? (s.slots[j] < 0 ? mine[0] : undefined);
                if (pick !== undefined && pick !== s.slots[j]) E.equip(s, pick, j);
            }
        }
    }
    function feed() {
        if (sc.food === 'nessuna') return;
        const rare = s.seen.length < 30 && s.slots.some(missing);
        for (let j = 0; j < CONFIG.bowls; j++) {
            if (s.food.bowls[j][1] >= 3) continue;
            let kind = { basic: 0, premium: 1, deluxe: 2 }[sc.food] ?? (rare && s.coins > 600 ? 2 : s.coins >= 100 || s.food.stock[0] ? 1 : 0);
            if (kind && !s.food.stock[kind - 1]) {
                const c = s.coins, big = kind * 2 - 1, small = big - 1;
                E.buyFood(s, s.coins > 5 * E.packPrice(s, big) ? big : small);
                pay('food', c);
            }
            if (!E.fillBowl(s, j, kind) && kind) E.fillBowl(s, j, 0);
        }
    }
    let gapDay = -1, gapNo = 0, shopDay = Infinity, catsDay = Infinity;
    for (let d = 0; d < days; d++) {
        const away = p.gaps && d < gapDay;
        if (p.gaps && !away && d && d % 10 === 0 && d >= gapDay) { gapDay = d + p.gaps[gapNo++ % p.gaps.length]; }
        if (!(p.gaps && d < gapDay)) for (const h of p.hours) {
            if (p.skip && rnd() < p.skip) continue;
            let t = d * DAY + (h + (rnd() - .5)) * H, end = t + (p.minutes[0] + (p.minutes[1] - p.minutes[0]) * rnd()) * MIN;
            t = Math.max(Math.floor(t), s.savedAt);
            E.reconcile(s, t);
            const before = log.punctual + log.late;
            const started = t;
            shop(); feed();
            while (t < end) {
                let busy = 0, e;
                if (e = s.list.find(e => e.phase === 3)) {
                    const c = s.coins, cc = s.cc;
                    log.maxStay = Math.max(log.maxStay, e.end - e.start);
                    E.discharge(s, e, t);
                    log.earned += s.coins - c; if (e.wild) log.earnedWild += s.coins - c; log.cc += s.cc - cc; s.cc > cc ? log.punctual++ : log.late++;
                    shop(); busy = 5;
                } else if (e = s.list.find(e => e.phase === 1)) {
                    while (e.phase === 1) { E.treat(s, e, e.plan[e.step], t); busy += 3; }
                    log.cured++; if (e.wild) log.curedWild++;
                } else if (e = s.list.find(e => !e.phase && !e.petted && !e.guest)) {
                    const c = s.coins; E.pet(s, e); log.petted += s.coins - c; busy = 4;
                } else if ((e = s.list.find(e => !e.phase && !e.well)) && E.admit(s, e)) busy = 3;
                else if (sc.food !== 'nessuna' && E.inBowls(s) < 6) { feed(); busy = 4; }
                // Nothing to do: wait for the next event, in steps that the game treats as watched time.
                const next = busy ? t + busy * S : s.list.some(e => e.well) ? t + 5 * S :
                    Math.max(t + S, Math.min(s.next, s.wild, end, ...s.list.filter(e => e.phase === 2).map(e => e.end)));
                for (; t < next;) { t = Math.min(next, t + (s.list.some(e => e.well) ? 5 * S : next - t)); E.reconcile(s, Math.floor(t)); log.minGarden = Math.min(log.minGarden, E.waiting(s).length); }
                t = Math.floor(t);
            }
            log.minutes += (t - started) / MIN;
            feed();
            log.idle = log.punctual + log.late === before ? log.idle + 1 : 0;
            log.stuck = Math.max(log.stuck, log.idle);
        }
        if (shopDay === Infinity && s.inventory.length === catalog.length) shopDay = d + 1;
        if (catsDay === Infinity && s.seen.length === 30) catsDay = d + 1;
        if (CHECKS.includes(d + 1)) out.push({ day: d + 1, level: s.level, coins: s.coins, ccLeft: s.cc, seen: s.seen.length, ...log });
    }
    return { out, levels: levels.map(x => x / DAY), shopDay, catsDay };
}

const pct = (a, q) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(q * b.length))]; };
const spread = a => [.1, .5, .9].map(q => +pct(a, q).toFixed(2));
function summary(sc, games) {
    const days = games[0].out.map(o => o.day), keys = Object.keys(games[0].out[0]).filter(k => k !== 'day');
    return {
        ...sc, games: games.length,
        checks: days.map((day, i) => ({ day, ...Object.fromEntries(keys.map(k => [k, spread(games.map(g => g.out[i][k]))])) })),
        levels: Array.from({ length: 9 }, (_, i) => ({ level: i + 2, reached: games.filter(g => g.levels[i + 1] !== undefined).length / games.length, day: spread(games.map(g => g.levels[i + 1] ?? Infinity)) })),
        shopDay: spread(games.map(g => g.shopDay)), catsDay: spread(games.map(g => g.catsDay)), blocked: games.filter(g => g.out.at(-1).stuck >= 5).length,
    };
}
module.exports = { engine, play, SCENARIOS, PROFILES, spread, summary };

if (!isMainThread && workerData?.sim) {
    const E = engine();
    parentPort.on('message', ({ i, n, days, only }) => {
        const sc = (only || SCENARIOS)[i], games = [];
        for (let k = 0; k < n; k++) games.push(play(E, sc, 20261226 + k * 7919, days));
        parentPort.postMessage(summary(sc, games));
    });
} else if (require.main === module) {
    const n = +process.argv[2] || 300, file = process.argv[3], filter = process.argv[4], days = +process.argv[5] || 180;
    const only = filter ? SCENARIOS.filter(x => new RegExp(filter).test(x.name)) : SCENARIOS, results = [];
    let next = 0;
    for (let w = 0; w < Math.min(os.cpus().length, only.length); w++) {
        const worker = new Worker(__filename, { workerData: { sim: true } });
        const give = () => next < only.length ? worker.postMessage({ i: next++, n, days, only }) : worker.terminate();
        worker.on('message', x => {
            results.push(x);
            const c = x.checks.at(-1), l = q => x.levels[q - 2].day[1];
            console.log(x.name.padEnd(34), 'L2', l(2)?.toFixed(1), 'L5', l(5)?.toFixed(1), 'L10 p10/50/90', x.levels[8].day.map(v => Number.isFinite(v) ? v.toFixed(0) : '-').join('/'), '| liv', c.level[1], 'gatti', c.seen[1], 'ogg', c.items[1], 'saldo', c.coins[1], 'cc', c.ccLeft[1], 'curati', c.cured[1], 'spontanei', c.curedWild[1], 'min giardino', c.minGarden[0], 'tardi', c.late[1], 'cibo', c.food[1], 'negozio g.', x.shopDay[1], 'gatti g.', x.catsDay[1], 'min', c.minCoins[0], 'max degenza', c.maxStay[2] / MIN, 'fermi', c.stuck[2], 'bloccate', x.blocked);
            give();
        });
        worker.on('error', e => { throw e; });
        give();
    }
    process.on('exit', () => { if (file) fs.writeFileSync(file, JSON.stringify(results.sort((a, b) => only.findIndex(x => x.name === a.name) - only.findIndex(x => x.name === b.name)), (k, v) => v === Infinity ? null : v, 1)); });
}
