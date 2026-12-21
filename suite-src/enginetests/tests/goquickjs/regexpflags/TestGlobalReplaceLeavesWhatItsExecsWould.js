/*---
description: go-quickjs TestGlobalReplaceLeavesWhatItsExecsWould
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		var g = /(\d)/g; g.lastIndex = 4;
		var out = ["a1b2c3".replace(g, "x"), RegExp.lastMatch, RegExp.$1, RegExp.leftContext, g.lastIndex];
		out.push("aab".replace(/a/gy, "X"), "baa".replace(/a/gy, "X"), "x".replace(/y/g, "z"), RegExp.lastMatch);
		return JSON.stringify(out);
	})(), "[\"axbxcx\",\"3\",\"3\",\"a1b2c\",0,\"XXb\",\"baa\",\"x\",\"a\"]");

;__ce.end(undefined);
