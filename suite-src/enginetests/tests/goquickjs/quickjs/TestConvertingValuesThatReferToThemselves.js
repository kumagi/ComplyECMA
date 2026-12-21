/*---
description: go-quickjs TestConvertingValuesThatReferToThemselves
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = {}; o.self = o; o
;
var a = []; a.push(a); checkEval(a, "");
var c = {Name: "c"}; c.Next = c; checkEval(c, "[object Object]");

;__ce.end(undefined);
