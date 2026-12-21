/*---
description: go-quickjs TestJSONBigInt
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { JSON.stringify(0n) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { JSON.stringify(Object(0n)) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("try { JSON.stringify({x: 0n}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
BigInt.prototype.toJSON = function () { return this.toString() }
		  var out = JSON.stringify(0n)
		  delete BigInt.prototype.toJSON
		  checkEval(out, "\"0\"");
});

;__ce.end(undefined);
