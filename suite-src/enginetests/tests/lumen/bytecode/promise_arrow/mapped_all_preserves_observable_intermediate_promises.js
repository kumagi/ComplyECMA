/*---
description: lumen bytecode::promise_arrow::tests::mapped_all_preserves_observable_intermediate_promises
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

                var log = [], a = [1,2,3,4,5,6,7,8];
                async function collect() {
                    return await Promise.all(a.map(async x => x * 2));
                }
                async function exercise() {
                    await collect();
                    const resolve = Promise.resolve;
                    const seen = [];
                    Promise.resolve = function(p) { seen.push(p); return resolve.call(this,p); };
                    await collect();
                    log.push(seen.length, seen[0] !== seen[1], seen[0] instanceof Promise);
                    Promise.resolve = resolve;
                    const iter = Array.prototype[Symbol.iterator];
                    Array.prototype[Symbol.iterator] = function() {
                        log.push(this[1] instanceof Promise);
                        return iter.call(this);
                    };
                    await collect();
                    Array.prototype[Symbol.iterator] = iter;
                    a.constructor = { get [Symbol.species]() { log.push('species'); return Array; } };
                    await collect();
                    delete a.constructor;
                    Object.defineProperty(a, 5, { get() { log.push('get'); a[7] = 12; return 6; } });
                    log.push((await collect())[7]);
                }
                exercise();
;
checkAsync(function () {
return log.join(',');
}, "8,true,true,true,species,get,24");

;__ce.end(undefined, $DONE);
