/*---
description: lumen builtins::promise::tests::late_shadowed_then_and_rejection_do_not_partially_subscribe
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [];
            var inputs = Array.from({length: 10}, (_, n) => Promise.resolve(n));
            Object.defineProperty(inputs[8], 'then', {get() {
                log.push('read');
                return (f, r) => { f(42); f(99); };
            }});
            Promise.all(inputs).then(a => log.push(a.join('/')));
            inputs[9] = Promise.reject('bad');
            Promise.all(inputs).catch(reason => log.push(reason));
;
checkAsync(function () {
return log.join(',');
}, "read,read,0/1/2/3/4/5/6/7/42/9,bad");

;__ce.end(undefined, $DONE);
