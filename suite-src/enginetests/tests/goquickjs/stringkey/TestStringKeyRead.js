/*---
description: go-quickjs TestStringKeyRead
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var out = [];
		function read(o, k) { return o[k]; }
		var proto = { inherited: "p", get viaGetter() { return "g"; } };
		var o = Object.create(proto); o.own = 1; o["7"] = "seven"; o.gone = 2; delete o.gone;
		var keys = ["own", "inherited", "viaGetter", "missing", "7", "toString", "gone", "__proto__", "length", "0"];
		for (var r = 0; r < 3; r++) {
		  for (var i = 0; i < keys.length; i++) {
		    var v = read(o, keys[i]);
		    out.push(typeof v === "function" ? "fn" : v === proto ? "proto" : String(v));
		  }
		  out.push(read([5, 6], "0"), read([5, 6], "length"), read("str", "length"), read(new Proxy({}, { get: function (t, k) { return "px:" + k; } }), "own"));
		  out.push(read(function f(a, b) {}, "length"), read(new String("ab"), "1"));
		  var fresh = "k" + r; o[fresh] = r; out.push(read(o, fresh), read(o, "nope" + r));
		}
		Object.defineProperty(proto, "inherited", { get: function () { return "now a getter"; } });
		out.push(read(o, "inherited"));
		checkEval(out.join(), "1,p,g,undefined,seven,fn,undefined,proto,undefined,undefined,5,2,3,px:own,2,b,0,,1,p,g,undefined,seven,fn,undefined,proto,undefined,undefined,5,2,3,px:own,2,b,1,,1,p,g,undefined,seven,fn,undefined,proto,undefined,undefined,5,2,3,px:own,2,b,2,,now a getter");

;__ce.end(undefined);
