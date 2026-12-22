/*---
description: jillclimb vm_reference::reference::resume_nested_assignments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
         let trace = '', total = 1, inner = 0;
         Object.defineProperty(globalThis, 'item', {
             configurable: true,
             get() { trace += 'G'; return null; },
             set() { throw 'stale'; }
         });
         function* update() {
             for (let i = 0; i < 3; ++i) {
                 try {
                     if (i === 1) continue;
                     total += (item ??= (inner = yield i));
                 } finally { trace += i; }
             }
             return total;
         }
         const it = update(), paused = it.next();
         checkEval(!paused.done && paused.value === 0 && trace === 'G' && inner === 0, "true");

;__ce.end(undefined);
