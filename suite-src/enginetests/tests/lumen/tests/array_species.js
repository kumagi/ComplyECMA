/*---
description: lumen tests::array_species
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
[1,2,3].map(5)
});

;__ce.end(undefined);
