/*---
description: go-quickjs TestRegExpFlagsAreReadAsTheScriptLeftThem
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		var out = [];
		out.push("aaa".replace(/a/g, "b"), "aaa".replace(/a/, "b"));
		var d = Object.getOwnPropertyDescriptor(RegExp.prototype, "global");
		Object.defineProperty(RegExp.prototype, "global", { get() { return false; }, configurable: true });
		out.push("aaa".replace(/a/g, "b"));
		Object.defineProperty(RegExp.prototype, "global", d);
		out.push("aaa".replace(/a/g, "b"));
		var re = /a/g; Object.defineProperty(re, "flags", { value: "" });
		out.push("aaa".replace(re, "c"));
		class R extends RegExp { get flags() { return ""; } }
		out.push("aaa".replace(new R("a", "g"), "d"));
		var log = [];
		var fd = Object.getOwnPropertyDescriptor(RegExp.prototype, "flags");
		Object.defineProperty(RegExp.prototype, "flags", { get() { log.push("flags"); return fd.get.call(this); } });
		out.push("aaa".replace(/a/g, "e"), log.length);
		Object.defineProperty(RegExp.prototype, "flags", fd);
		delete RegExp.prototype.sticky;
		out.push("aaa".replace(/a/g, "f"), "a,b".split(/,/).length);
		return JSON.stringify(out);
	})(), "[\"bbb\",\"baa\",\"baa\",\"bbb\",\"caa\",\"daa\",\"eee\",1,\"fff\",2]");

;__ce.end(undefined);
