/*---
description: lumen tests::direct_await_preserves_jobs_and_observable_resolution
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [];
            async function fold(n) {
                let x = n;
                for (let j = 1; j <= 3; j++) x *= await Promise.resolve(j);
                return x;
            }
            async function main() {
                log.push(await fold(2));
                log.push(await fold(3));
                Promise.resolve().then(() => log.push("queued"));
                log.push(await fold(4));
                const resolve = Promise.resolve;
                Promise.resolve = function(v) { return resolve.call(Promise, v + 1); };
                log.push(await fold(1));
                Promise.resolve = resolve;
                let reads = 0;
                Object.defineProperty(Promise.prototype, "constructor", {
                    get() { reads++; return Promise; }, configurable: true
                });
                log.push(await fold(5), reads);
            }
            main();
;
checkAsync(function () {
return log.join();
}, "12,18,queued,24,24,30,4");

;__ce.end(undefined, $DONE);
