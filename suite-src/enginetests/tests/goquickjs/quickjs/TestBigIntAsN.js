/*---
description: go-quickjs TestBigIntAsN
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		var vals = [0n, 1n, -1n, 2n, -2n, 255n, -256n, 2n**31n, -(2n**31n), 2n**53n+1n, 2n**63n-1n, -(2n**63n), 2n**63n,
			-(2n**63n)-1n, 2n**64n-1n, 2n**64n, -(2n**64n), 2n**64n+5n, -(2n**64n)-5n, 2n**100n+12345n, -(2n**100n)-12345n,
			0xdeadbeefcafebaben, -0xdeadbeefcafebabe1234n];
		var widths = [0, 1, 2, 7, 8, 31, 32, 33, 53, 63, 64, 65, 100, 127, 128, 129];
		var out = [];
		for (var v of vals) for (var w of widths) out.push(BigInt.asIntN(w, v) + "/" + BigInt.asUintN(w, v));
		out.push(String(BigInt.asUintN(64, "123")), String(BigInt.asIntN(8, true)));
		try { BigInt.asIntN(8, 1) } catch (e) { out.push(e.constructor.name) }
		out.push(String(BigInt.asUintN(3, { valueOf() { return 13n } })));
		var s = out.join(",");
		var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
		checkEval(out.length + " " + s.length + " " + h, "372 6951 -1183738882");
});

testCase(1, function () {

		var out = [];
		for (const f of [()=>BigInt.asUintN("8", 257n), ()=>BigInt.asUintN(8.5, 257n), ()=>BigInt.asIntN(64, -1n),
			()=>BigInt.asUintN(64, -1n), ()=>BigInt.asUintN(2**53, 5n), ()=>BigInt.asIntN(0, 5n), ()=>BigInt.asUintN(-1, 1n),
			()=>BigInt.asUintN(64, 1), ()=>BigInt.asUintN({valueOf(){return 4}}, 31n), ()=>BigInt.asIntN(NaN, 7n),
			()=>BigInt.asIntN(-0, 7n), ()=>BigInt.asUintN(65, -1n)]) {
			try { out.push(String(f())) } catch (e) { out.push(e.constructor.name) }
		}
		checkEval(out.join(","), "1,1,-1,18446744073709551615,RangeError,0,RangeError,TypeError,15,0,0,36893488147419103231");
});

;__ce.end(undefined);
