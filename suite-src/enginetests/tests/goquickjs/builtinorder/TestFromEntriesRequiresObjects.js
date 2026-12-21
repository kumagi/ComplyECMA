/*---
description: go-quickjs TestFromEntriesRequiresObjects
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { Object.fromEntries([\"ab\"]) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { Object.fromEntries([1]) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval(JSON.stringify(Object.fromEntries([["a", 1], ["b", 2]])), "{\"a\":1,\"b\":2}");
});

testCase(3, function () {
var closed = false
		  var it = {[Symbol.iterator]: function () {
		    return {
		      next: function () { return {done: false, value: "ab"} },
		      return: function () { closed = true; return {} },
		    }
		  }}
		  try { Object.fromEntries(it) } catch (e) {}
		  checkEval(String(closed), "true");
});

;__ce.end(undefined);
