/*---
description: lumen tests::promise_all_array_iterator_close_exposes_advanced_position
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var log = [], saved;
            var proto = Object.getPrototypeOf([][Symbol.iterator]());
            proto.return = function() { saved = this; return {}; };
            var p = Promise.resolve(2);
            Object.defineProperty(p, 'then', { get() { throw 'stop'; } });
            Promise.all([Promise.resolve(1), p, 3]).catch(e => log.push(e));
            log.push(saved.next().value);
;
checkAsync(function () {
return log.join(',');
}, "3,stop");

;__ce.end(undefined, $DONE);
