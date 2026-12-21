/*---
description: lumen tests::promise_combinator_this_check
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
typeof Promise.all([])
;
checkAsync(function () {
return typeof Promise.race([Promise.resolve(1)]);
}, "object");

;__ce.end(undefined, $DONE);
