/*---
description: go-quickjs TestJSONReviverWalk
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Object.prototype.b = 3
		  var deleted
		  var o = JSON.parse('{"a": 1, "b": 2}', function (k, v) {
		    if (k === "a") deleted = delete this.b
		    return v
		  })
		  var out = [deleted, o.a, o.hasOwnProperty("b"), o.b].join(",")
		  delete Object.prototype.b
		  checkEval(out, "true,1,true,3");
});

testCase(1, function () {
var arr = JSON.parse("[1, 2]", function (k, v) {
		    if (k === "0") Object.defineProperty(this, "1", {configurable: false})
		    if (k === "1") return 22
		    return v
		  })
		  checkEval(arr.join(","), "1,2");
});

testCase(2, function () {
checkEval((0, eval)("var bad = new Proxy({a: 1}, {deleteProperty() { throw new RangeError() }})\n\t\t  try {\n\t\t    JSON.parse(\"[0,0]\", function () { this[1] = bad })\n\t\t    \"no throw\"\n\t\t  } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(3, function () {
checkEval((0, eval)("var bad = new Proxy({0: null}, {defineProperty() { throw new RangeError() }})\n\t\t  try {\n\t\t    JSON.parse('[\"first\", null]', function (_, value) {\n\t\t      if (value === \"first\") this[1] = bad\n\t\t      return value\n\t\t    })\n\t\t    \"no throw\"\n\t\t  } catch (e) { e.constructor.name }"), "RangeError");
});

;__ce.end(undefined);
