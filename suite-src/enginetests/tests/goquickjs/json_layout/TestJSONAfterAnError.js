/*---
description: go-quickjs TestJSONAfterAnError
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var ok = 0, s = {a: 1}, deep = [], x = deep;
		for (var i = 0; i < 300; i++) { var n = []; x.push(n); x = n; }
		x.push({toJSON() { throw new Error("no"); }});
		for (var i = 0; i < 3000; i++) {
			try { JSON.stringify(deep); } catch (e) { ok++; }
		}
		checkEval(ok + JSON.stringify(s) + JSON.stringify(deep[0][0].length), "3000{\"a\":1}1");
});

testCase(1, function () {
var c = {a: [1, 2, {}]}; c.a[2].c = c; var n = 0;
		for (var i = 0; i < 100; i++) { try { JSON.stringify(c); } catch (e) { n++; } }
		delete c.a[2].c; checkEval(n + JSON.stringify(c, null, 1).length, "129");
});

testCase(2, function () {
var bad = 0; for (var i = 0; i < 100; i++) { try { JSON.parse('[1,2,{"a":[3,'); } catch (e) { bad++; } }
		checkEval(bad + JSON.stringify(JSON.parse('[1,{"a":[]}]')), "100[1,{\"a\":[]}]");
});

;__ce.end(undefined);
