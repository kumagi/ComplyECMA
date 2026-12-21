/*---
description: go-quickjs TestJSONPrimitivesHaveNoToJSON
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
String.prototype.toJSON = () => "X"
		  var out = [JSON.stringify("s"), JSON.stringify({a: "s"}), JSON.stringify(["s"]), JSON.stringify(new String("s"))].join(" ")
		  delete String.prototype.toJSON
		  checkEval(out, "\"s\" {\"a\":\"s\"} [\"s\"] \"X\"");
});

testCase(1, function () {
Number.prototype.toJSON = () => "X"; Boolean.prototype.toJSON = () => "Y"
		  var out = [JSON.stringify(1), JSON.stringify([true])].join(" ")
		  delete Number.prototype.toJSON; delete Boolean.prototype.toJSON
		  checkEval(out, "1 [true]");
});

testCase(2, function () {
checkEval(JSON.stringify({a: "s"}, (k, v) => typeof v === "string" ? v + "!" : v), "{\"a\":\"s!\"}");
});

;__ce.end(undefined);
