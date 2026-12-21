/*---
description: lumen tests::global_declaration_instantiation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "$262.evalScript('let undefined;')");

;__ce.end(undefined);
