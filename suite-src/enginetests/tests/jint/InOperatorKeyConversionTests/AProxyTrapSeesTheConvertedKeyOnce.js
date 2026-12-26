/*---
description: jint InOperatorKeyConversionTests::AProxyTrapSeesTheConvertedKeyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var p = new Proxy([], { has(t, k) { log.push(typeof k + ":" + String(k)); return false; } });
var key = { toString() { log.push("toString"); return "foo"; } };
key in p;
checkEval(log.join(", "), "toString, string:foo");

;__ce.end(undefined);
