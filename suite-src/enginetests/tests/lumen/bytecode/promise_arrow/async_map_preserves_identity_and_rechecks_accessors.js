/*---
description: lumen bytecode::promise_arrow::tests::async_map_preserves_identity_and_rechecks_accessors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [];
            async function test() {
                let bias = 2;
                const a = [1,1,2,3,4,5,6,7];
                const cb = async x => x + bias;
                const mapped = a.map(cb);
                log.push(mapped[0] !== mapped[1], mapped[1] instanceof Promise);
                Object.defineProperty(a, 3, {get() { bias = 5; return 3; }});
                const second = a.map(cb);
                log.push((await Promise.all(mapped)).join('/'));
                log.push((await Promise.all(second)).join('/'));
            }
            test();
;
checkAsync(function () {
return log.join(',');
}, "true,true,3/3/4/5/6/7/8/9,3/3/4/8/9/10/11/12");

;__ce.end(undefined, $DONE);
