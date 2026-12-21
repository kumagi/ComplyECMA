/*---
description: lumen tests::promise_all_mixed_subscriptions_share_count
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [], p = Promise.resolve(1), q = Promise.resolve(3);
            Promise.resolve = x => x;
            class Child extends Promise { constructor(f) { super(f); log.push('child'); } }
            q.constructor = { get [Symbol.species]() { log.push('species'); return Child; } };
            Promise.all([p, {then(f) { f(2); f(99); }}, q]).then(a => log.push(a.join('+')));
;
checkAsync(function () {
return log.join(',');
}, "species,child,1+2+3");

;__ce.end(undefined, $DONE);
