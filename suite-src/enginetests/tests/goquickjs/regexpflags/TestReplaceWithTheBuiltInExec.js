/*---
description: go-quickjs TestReplaceWithTheBuiltInExec
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		var out = [];
		out.push("a1b22c".replace(/(\d)(x)?/g, function (m, d, x, pos, s) {
			return "[" + m + d + x + pos + s.length + RegExp.$1 + "]";
		}));
		out.push("abc".replace(/x*/g, "-"), "\u{1F600}".replace(/(?:)/gu, "."), "aaa".replace(/a/, "$&$&"));
		var ro = /a/g; Object.defineProperty(ro, "lastIndex", { writable: false });
		try { "aa".replace(ro, "b"); } catch (e) { out.push(e.constructor.name); }
		var sticky = /a/y; sticky.lastIndex = 1; out.push("aab".replace(sticky, "X"), sticky.lastIndex);
		var own = /a/g; own.exec = function () { return null; }; out.push("aa".replace(own, "b"));
		var named = /(?<n>a)/g; out.push("aa".replace(named, "$<n>!"), "aa".replace(named, function () { return typeof arguments[arguments.length - 1]; }));
		var saved = RegExp.prototype.exec;
		RegExp.prototype.exec = function (s) { out.push("exec"); return saved.call(this, s); };
		out.push("ab".replace(/b/, "c"));
		RegExp.prototype.exec = saved;
		var g = /b/g; "abb".replace(g, "c"); out.push(g.lastIndex);
		return JSON.stringify(out);
	})(), "[\"a[11undefined162]b[22undefined362][22undefined462]c\",\"-a-b-c-\",\".\ud83d\ude00.\",\"aaaa\",\"TypeError\",\"aXb\",2,\"aa\",\"a!a!\",\"objectobject\",\"exec\",\"ac\",0]");

;__ce.end(undefined);
