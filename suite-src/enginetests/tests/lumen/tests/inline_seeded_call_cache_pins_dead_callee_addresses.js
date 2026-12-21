/*---
description: lumen tests::inline_seeded_call_cache_pins_dead_callee_addresses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var OLD_HITS = [0, 0, 0, 0];
             var oldFns = [
               Function('x', 'OLD_HITS[0]++; try { return x + 1; } catch (e) { return -1; }'),
               Function('x', 'OLD_HITS[1]++; try { return x + 2; } catch (e) { return -1; }'),
               Function('x', 'OLD_HITS[2]++; try { return x + 3; } catch (e) { return -1; }'),
               Function('x', 'OLD_HITS[3]++; try { return x + 4; } catch (e) { return -1; }')
             ];
             function leaf(x) { return x * 2; }
             function dispatch(fn, x) { return leaf(fn(x)); }
             function outer(fn, x) { return dispatch(fn, x); }
             for (var i = 0; i < 800; i++) outer(oldFns[i & 3], i & 7);

             function epochLeaf(x) { return x - 1; }
             function epochDriver(x) { return epochLeaf(x); }
             function epochOuter(x) { return epochDriver(x); }
             for (var i = 0; i < 400; i++) epochOuter(i);
             for (var i = 0; i < 4; i++) {
               if (outer(oldFns[i], 10) !== (11 + i) * 2)
                 throw 'dead call seed: stale epoch refill ' + i;
             }
             if (OLD_HITS.join(',') !== '201,201,201,201')
               throw 'dead call seed: wrong old hit counts ' + OLD_HITS.join(',');

             oldFns = null;
             function makeFresh(k) { return function (x) { return k + x; }; }
             var churn = [];
             for (var i = 0; i < 512; i++) churn[i] = makeFresh(1000 + i);
             for (var i = 0; i < churn.length; i++) {
               if (outer(churn[i], 1) !== (1001 + i) * 2)
                 throw 'dead call seed: recycled callee ' + i;
             }
             var replacementHits = 0;
             var replacement = function (x) { replacementHits++; return x * 3; };
             if (outer(replacement, 4) !== 24 ||
                 outer(replacement, 5) !== 30 || replacementHits !== 2)
               throw 'dead call seed: final refill';
             checkEval('ok', "ok");

;__ce.end(undefined);
