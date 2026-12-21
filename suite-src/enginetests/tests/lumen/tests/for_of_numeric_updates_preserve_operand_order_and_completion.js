/*---
description: lumen tests::for_of_numeric_updates_preserve_operand_order_and_completion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
const n=2; for (let v of [3]) n += v
});

;__ce.end(undefined);
