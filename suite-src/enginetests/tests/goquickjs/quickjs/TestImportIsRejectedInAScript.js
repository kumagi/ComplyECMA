/*---
description: go-quickjs TestImportIsRejectedInAScript
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "import {x} from \"m\";");

;__ce.end(undefined);
