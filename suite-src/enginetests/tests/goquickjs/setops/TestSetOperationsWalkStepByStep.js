/*---
description: go-quickjs TestSetOperationsWalkStepByStep
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		function observable(values, log) {
			var index = 0
			return {
				size: values.length,
				has: function (v) { log.push("has " + v); return values.indexOf(v) >= 0 },
				keys: function () {
					log.push("keys")
					return {
						next: function () {
							log.push("next")
							return {done: index >= values.length, value: values[index++]}
						},
						return: function () { log.push("return"); return {} },
					}
				},
			}
		}
	var log = []
		  var s = new Set(["a", "b", "c", "d"])
		  checkEval(String(s.isDisjointFrom(observable(["x", "a", "y"], log))) + "|" + log.join(","), "false|keys,next,next,return");
});

testCase(1, function () {

		function observable(values, log) {
			var index = 0
			return {
				size: values.length,
				has: function (v) { log.push("has " + v); return values.indexOf(v) >= 0 },
				keys: function () {
					log.push("keys")
					return {
						next: function () {
							log.push("next")
							return {done: index >= values.length, value: values[index++]}
						},
						return: function () { log.push("return"); return {} },
					}
				},
			}
		}
	var log = []
		  var s = new Set(["a", "b", "c"])
		  checkEval(String(s.isSupersetOf(observable(["a", "z", "b"], log))) + "|" + log.join(","), "false|keys,next,next,return");
});

testCase(2, function () {

		function observable(values, log) {
			var index = 0
			return {
				size: values.length,
				has: function (v) { log.push("has " + v); return values.indexOf(v) >= 0 },
				keys: function () {
					log.push("keys")
					return {
						next: function () {
							log.push("next")
							return {done: index >= values.length, value: values[index++]}
						},
						return: function () { log.push("return"); return {} },
					}
				},
			}
		}
	var log = []
		  var s = new Set(["a", "b", "c"])
		  checkEval(String(s.isSupersetOf(observable(["a", "b"], log))) + "|" + log.join(","), "true|keys,next,next,next");
});

testCase(3, function () {

		function observable(values, log) {
			var index = 0
			return {
				size: values.length,
				has: function (v) { log.push("has " + v); return values.indexOf(v) >= 0 },
				keys: function () {
					log.push("keys")
					return {
						next: function () {
							log.push("next")
							return {done: index >= values.length, value: values[index++]}
						},
						return: function () { log.push("return"); return {} },
					}
				},
			}
		}
	var log = []
		  var s = new Set(["a"])
		  checkEval(String(s.isDisjointFrom(observable(["x", "y"], log))) + "|" + log.join(","), "true|has a");
});

testCase(4, function () {

		function observable(values, log) {
			var index = 0
			return {
				size: values.length,
				has: function (v) { log.push("has " + v); return values.indexOf(v) >= 0 },
				keys: function () {
					log.push("keys")
					return {
						next: function () {
							log.push("next")
							return {done: index >= values.length, value: values[index++]}
						},
						return: function () { log.push("return"); return {} },
					}
				},
			}
		}
	var s = new Set(["a", "b"])
		  var evil = {size: 1, has: function () { return false },
		    keys: function () {
		      var done = false
		      return {next: function () { s.delete("b"); var d = done; done = true
		        return {done: d, value: "z"} }}
		    }};
		  checkEval([...s.union(evil)].join(","), "a,b,z");
});

;__ce.end(undefined);
