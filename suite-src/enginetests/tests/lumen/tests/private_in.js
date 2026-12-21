/*---
description: lumen tests::private_in
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
class C{#x=1; static has(o){return #x in o}} C.has(5)
});

;__ce.end(undefined);
