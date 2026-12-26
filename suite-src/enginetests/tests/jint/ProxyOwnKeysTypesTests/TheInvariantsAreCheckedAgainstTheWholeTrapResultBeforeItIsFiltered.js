/*---
description: jint ProxyOwnKeysTypesTests::TheInvariantsAreCheckedAgainstTheWholeTrapResultBeforeItIsFiltered
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = Symbol("s");
var target = Object.defineProperty({}, s, { value: 1, configurable: false });
var p = new Proxy(target, { ownKeys() { return []; } });
var name;
try { Object.getOwnPropertyNames(p); name = "no error"; } catch (e) { name = e.constructor.name; }
checkEval(name, "TypeError");

;__ce.end(undefined);
