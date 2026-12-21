/*---
description: go-quickjs TestMegamorphicOwnTable
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var out = [];
		function read(o) { return o.k; }
		var objs = [];
		for (var s = 0; s < 40; s++) { var o = {}; for (var j = 0; j < s % 13; j++) o["p" + s + "_" + j] = j; o.k = s; objs.push(o); }
		for (var r = 0; r < 4; r++) { var t = 0; for (var i = 0; i < objs.length; i++) t += read(objs[i]); out.push(t); }
		delete objs[3].k; objs[3].k = "re"; out.push(read(objs[3]));
		Object.defineProperty(objs[5], "k", { get: function () { return "getter"; } }); out.push(read(objs[5]));
		objs[7].extra = 1; out.push(read(objs[7]));
		Object.freeze(objs[9]); out.push(read(objs[9]));
		var arr = [1]; arr.k = "arr"; var fn = function () {}; fn.k = "fn";
		out.push(read(arr), read(fn), read(Object.create(objs[11])), read({}), read("str"));
		var dict = {}; for (var q = 0; q < 100; q++) dict["d" + q] = q; dict.k = "dict"; delete dict.d5; out.push(read(dict));
		for (var r = 0; r < 2; r++) { var t = 0; for (var i = 0; i < objs.length; i++) { var v = read(objs[i]); t += typeof v === "number" ? v : 0; } out.push(t); }
		checkEval(out.join(), "780,780,780,780,re,getter,7,9,arr,fn,11,,,dict,772,772");

;__ce.end(undefined);
