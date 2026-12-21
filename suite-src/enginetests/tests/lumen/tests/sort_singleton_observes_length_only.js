/*---
description: lumen tests::sort_singleton_observes_length_only
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const log = [];
            const receiver = new Proxy([7], {
                get(target, key) { log.push(key); return target[key]; },
                has() { throw "unexpected has"; },
                set() { throw "unexpected write"; }
            });
            const result = Array.prototype.sort.call(receiver);
            [result === receiver, ...log].join(',')
;
checkEval(Object.freeze([7]).sort()[0], "7");

;__ce.end(undefined);
