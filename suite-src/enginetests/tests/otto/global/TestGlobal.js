/*---
description: otto global::TestGlobal
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
new eval()
});

;__ce.end(undefined);
