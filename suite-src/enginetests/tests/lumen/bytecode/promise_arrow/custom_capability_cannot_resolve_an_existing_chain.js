/*---
description: lumen bytecode::promise_arrow::tests::custom_capability_cannot_resolve_an_existing_chain
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [];
            async function test() {
                const p = Promise.resolve(1).then(n => n + 2);
                const next = p.then(n => n * 4);
                const resolve = x => log.push(x);
                function C(executor) { executor(resolve, () => {}); return p; }
                const token = Promise.withResolvers.call(C);
                log.push(token.promise === p, token.resolve === resolve);
                token.resolve('foreign');
                log.push(await next);
            }
            test();
;
checkAsync(function () {
return log.join(',');
}, "true,true,foreign,12");

;__ce.end(undefined, $DONE);
