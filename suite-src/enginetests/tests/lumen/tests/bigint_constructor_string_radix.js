/*---
description: lumen tests::bigint_constructor_string_radix
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt('0x10') === 16n
;
checkEval(BigInt('0o17') === 15n, "true");
checkEval(BigInt('0b101') === 5n, "true");
checkEval(BigInt('  -42  ') === -42n, "true");
checkEval(BigInt('') === 0n, "true");
checkEval(BigInt({valueOf(){return 7n;}}) === 7n, "true");

;__ce.end(undefined);
