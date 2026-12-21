/*---
description: go-quickjs TestIteratorNextIsCheckedWhenCalled
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("\n\t\t  var iterable = {}\n\t\t  var iterator = {return: function () { return null }}\n\t\t  iterable[Symbol.iterator] = function () { return iterator }\n\t\t  function* g() { for ([...{}[yield]] of [iterable]) {} }\n\t\t  var it = g(); it.next()\n\t\t  try { it.return(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("\n\t\t  var iterable = {}\n\t\t  iterable[Symbol.iterator] = function () { return {next: 1} }\n\t\t  try { for (var x of iterable) {} ; \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
