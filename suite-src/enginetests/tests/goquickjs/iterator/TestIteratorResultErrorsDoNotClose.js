/*---
description: go-quickjs TestIteratorResultErrorsDoNotClose
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var returnCount = 0, iterationCount = 0
		  var iterable = {}
		  iterable[Symbol.iterator] = function () {
		    return {
		      next: function () { return {done: false, get value() { throw new RangeError() }} },
		      return: function () { returnCount++; return {} }
		    }
		  }
		  var caught = ""
		  try { for (var x of iterable) { iterationCount++ } }
		  catch (e) { caught = e.constructor.name }
		  checkEval([caught, iterationCount, returnCount].join(","), "RangeError,0,0");
});

testCase(1, function () {
var returnCount = 0
		  var iterable = {}
		  iterable[Symbol.iterator] = function () {
		    return {
		      next: function () { return {get done() { throw new RangeError() }} },
		      return: function () { returnCount++; return {} }
		    }
		  }
		  var caught = ""
		  try { for (var x of iterable) {} } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + returnCount, "RangeError,0");
});

testCase(2, function () {
var returnCount = 0
		  var iterable = {}
		  iterable[Symbol.iterator] = function () {
		    return {
		      next: function () { return {done: false, value: 1} },
		      return: function () { returnCount++; return {} }
		    }
		  }
		  for (var x of iterable) { break }
		  checkEval(String(returnCount), "1");
});

testCase(3, function () {
var returnCount = 0
		  var iterable = {}
		  iterable[Symbol.iterator] = function () {
		    return {
		      next: function () { return {done: false, value: 1} },
		      return: function () { returnCount++; return {} }
		    }
		  }
		  try { for (var x of iterable) { throw new RangeError() } } catch (e) {}
		  checkEval(String(returnCount), "1");
});

;__ce.end(undefined);
