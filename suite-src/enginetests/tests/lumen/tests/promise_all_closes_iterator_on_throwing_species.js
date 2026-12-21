/*---
description: lumen tests::promise_all_closes_iterator_on_throwing_species
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [], p = Promise.resolve(0);
            Object.defineProperty(Promise, Symbol.species, {configurable:true, get() {
                log.push('species'); throw 'oops';
            }});
            var it = { [Symbol.iterator]() { return this; },
                next() { return {value:p, done:log.length > 0}; },
                return() { log.push('close'); return {}; } };
            var result = Promise.all(it);
            delete Promise[Symbol.species];
            result.catch(e => log.push(e));
;
checkAsync(function () {
return log.join(',');
}, "species,close,oops");

;__ce.end(undefined, $DONE);
