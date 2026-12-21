/*---
description: lumen tests::class_constructor_call_and_return_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
class C {}; C()
});

;__ce.end(undefined);
