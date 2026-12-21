/*---
description: lumen tests::abstract_subclass
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
new Iterator()
});

;__ce.end(undefined);
