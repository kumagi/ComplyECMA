/*---
description: lumen tests::inline_recompile_preserves_four_way_call_sites_across_epoch_refill
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f0(x) { return x + 1; }
             function f1(x) { return x + 2; }
             function f2(x) { return x + 3; }
             function f3(x) { return x + 4; }
             var tasks = [{ run: f0 }, { run: f1 }, { run: f2 }, { run: f3 }];
             function dispatch(task, x) { return task.run(x); }
             function outer(task, x) { return dispatch(task, x); }
             for (var i = 0; i < 800; i++) outer(tasks[i & 3], i & 7);

             function check(value, message) {
               if (!value) throw 'seeded call cache: ' + message;
             }
             check([outer(tasks[0], 10), outer(tasks[1], 10),
                    outer(tasks[2], 10), outer(tasks[3], 10)].join(',') ===
                   '11,12,13,14', 'four inherited ways');

             var replacementHits = 0;
             tasks[1].run = function (x) { replacementHits++; return x * 10; };
             check(outer(tasks[1], 7) === 70 && replacementHits === 1,
                   'fifth callee deopt');

             // Compiling this independent caller produces another second-stage chunk and bumps
             // the process-wide call epoch after the replacement entry above was filled.
             function epochLeaf(x) { return x + 100; }
             function epochDriver(x) { return epochLeaf(x); }
             function epochOuter(x) { return epochDriver(x); }
             for (var i = 0; i < 400; i++) epochOuter(i);

             check(outer(tasks[1], 8) === 80 && replacementHits === 2,
                   'epoch miss refilled once');
             check(outer(tasks[1], 9) === 90 && replacementHits === 3,
                   'refilled replacement hit');
             var secondHits = 0;
             tasks[3].run = function (x) { secondHits++; return x * 100; };
             check(outer(tasks[3], 6) === 600 && secondHits === 1,
                   'post-epoch method mutation');
             check(outer(tasks[0], 5) === 6 && outer(tasks[2], 5) === 8,
                   'original inline ways remain live');
             checkEval('ok', "ok");

;__ce.end(undefined);
