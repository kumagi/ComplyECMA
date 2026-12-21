/*---
description: lumen bytecode::promise_arrow::tests::numeric_chain_guard_misses_preserve_iteration_and_rejections
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

                var log = [];
                async function chain(p, a) {
                    for (const n of a) p = p.then(x => x + n);
                    return await p;
                }
                async function exercise() {
                    const a = [1,2,3,4,5,6,7,8];
                    const p = Promise.resolve(1);
                    p.constructor = {get [Symbol.species]() { log.push('species'); return Promise; }};
                    log.push(await chain(p, a));
                    try { await chain(Promise.reject('bad'), a); } catch (e) { log.push(e); }
                    const pending = Promise.withResolvers();
                    const result = chain(pending.promise, a);
                    pending.resolve('x');
                    log.push(await result);
                    Object.defineProperty(a, 6, {get() { log.push('get'); a[7] = 10; return 7; }});
                    log.push(await chain(Promise.resolve(0), a));
                    a[Symbol.iterator] = function*() { yield 100; yield 200; };
                    log.push(await chain(Promise.resolve(1), a));
                }
                exercise();
;
checkAsync(function () {
return log.join(',');
}, "species,37,bad,x12345678,get,38,301");

;__ce.end(undefined, $DONE);
