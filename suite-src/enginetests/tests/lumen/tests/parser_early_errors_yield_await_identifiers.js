/*---
description: lumen tests::parser_early_errors_yield_await_identifiers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function *g(){ yield\n* 2; }");

;__ce.end(undefined);
