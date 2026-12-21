/*---
description: lumen tests::static_block_forbids_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C{static{arguments}}");

;__ce.end(undefined);
