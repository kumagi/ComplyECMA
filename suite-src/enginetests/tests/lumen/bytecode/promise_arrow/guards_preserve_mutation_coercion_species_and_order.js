/*---
description: lumen bytecode::promise_arrow::tests::guards_preserve_mutation_coercion_species_and_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

                var log = [];
                async function test() {
                    let bias = 1;
                    let p = Promise.resolve(1);
                    let a = p.then(x => x + bias);
                    bias = 9;
                    let b = p.then(x => x + 1).then(x => x * 2);
                    Promise.resolve().then(() => log.push("tick"));
                    let c = Promise.resolve("x").then(x => x + 4);
                    let d = Promise.resolve(3);
                    d.constructor = {get [Symbol.species]() {log.push("species"); return Promise;}};
                    let f = d.then(x => x + 5);
                    p.then = fn => { log.push("own"); return fn(8); };
                    let g = p.then(x => x - 1);
                    log.push((await Promise.all([a,b,c,f,g])).join('/'));
                }
                test();
;
checkAsync(function () {
return log.join(',');
}, "species,own,tick,10/4/x4/8/7");

;__ce.end(undefined, $DONE);
