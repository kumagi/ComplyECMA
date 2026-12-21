/*---
description: lumen tests::promise_try_regexp_escape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
RegExp.escape(5)
});

;__ce.end(undefined);
