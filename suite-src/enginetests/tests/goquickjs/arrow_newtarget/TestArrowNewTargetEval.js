/*---
description: go-quickjs TestArrowNewTargetEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function F() { this.e = () => eval('new.target'); this.n = () => () => eval('new.target') }
		var f = new F(); checkEval([f.e() === F, f.n()() === F].join(), "true,true");

;__ce.end(undefined);
