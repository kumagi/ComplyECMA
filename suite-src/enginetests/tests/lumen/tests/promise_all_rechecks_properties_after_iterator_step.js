/*---
description: lumen tests::promise_all_rechecks_properties_after_iterator_step
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [], p = Promise.resolve(1), q = Promise.resolve(2);
            var original = Promise.prototype.then;
            function* inputs() {
                yield p;
                Object.defineProperty(q, 'constructor', {get() { log.push('ctor'); return Promise; }});
                Object.defineProperty(q, 'then', {get() { log.push('then'); return original; }});
                Object.defineProperty(Promise, Symbol.species, { configurable: true,
                    get() { log.push('species'); return Promise; } });
                yield q;
                delete Promise[Symbol.species];
            }
            Promise.all(inputs()).then(a => log.push(a.join('+')));
;
checkAsync(function () {
return log.join(',');
}, "ctor,then,ctor,species,1+2");

;__ce.end(undefined, $DONE);
