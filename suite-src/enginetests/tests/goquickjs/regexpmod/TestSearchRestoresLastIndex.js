/*---
description: go-quickjs TestSearchRestoresLastIndex
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var re = /b/g; re.lastIndex = 86; var i = "abc".search(re)
		  checkEval(i + "," + re.lastIndex, "1,86");
});

testCase(1, function () {
var fake = {lastIndex: 86, exec: function () { throw new RangeError() }}
		  try { RegExp.prototype[Symbol.search].call(fake, "") } catch (e) {}
		  checkEval(String(fake.lastIndex), "0");
});

testCase(2, function () {
var fake = {lastIndex: 86, exec: function () { return null }}
		  var i = RegExp.prototype[Symbol.search].call(fake, "")
		  checkEval(i + "," + fake.lastIndex, "-1,86");
});

;__ce.end(undefined);
