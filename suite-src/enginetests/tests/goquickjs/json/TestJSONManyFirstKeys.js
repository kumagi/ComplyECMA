/*---
description: go-quickjs TestJSONManyFirstKeys
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o;
		for (var i = 0; i < 1000; i++) o = JSON.parse('{"first' + i + '":1}');
		var a = JSON.parse('{"late":1,"more":2}'), b = JSON.parse('{"late":3,"more":4}');
		function rd(p) { return p.late + p.more; }
		var s = 0;
		for (var i = 0; i < 3000; i++) s += rd(i & 1 ? a : b);
		checkEval(s, "15000");

;__ce.end(undefined);
