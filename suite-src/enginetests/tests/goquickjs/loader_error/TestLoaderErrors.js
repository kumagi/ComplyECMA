/*---
description: go-quickjs TestLoaderErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(() => { throw Object.assign(new Error("from script"), { code: "E_SCRIPT" }) }, "() => { throw Object.assign(new Error(\"from script\"), { code: \"E_SCRIPT\" }) }");

;__ce.end(undefined);
