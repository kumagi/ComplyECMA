/*---
description: jint ProxyTests::ConstructTrapReceivesCreateArrayFromListArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p = new Proxy(function () {}, { construct: (t, args) => ({ len: args.length, first: args[0] }) });
var r = new p(42);
checkEval(r.len + ':' + r.first, "1:42");

;__ce.end(undefined);
