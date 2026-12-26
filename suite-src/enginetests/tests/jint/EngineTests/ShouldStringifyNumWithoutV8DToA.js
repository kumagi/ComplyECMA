/*---
description: jint EngineTests::ShouldStringifyNumWithoutV8DToA
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify(53.6841659), "53.6841659");

;__ce.end(undefined);
