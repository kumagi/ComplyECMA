/*---
description: go-quickjs TestReverseLeavesHolesAlone
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  var o = {length: 4, 0: "a", 3: "d"}
		  var p = new Proxy(o, {
		    has: function (t, k) { log.push("has:" + String(k)); return Reflect.has(t, k) },
		    get: function (t, k, r) { log.push("get:" + String(k)); return Reflect.get(t, k, r) },
		    set: function (t, k, v, r) { log.push("set:" + String(k)); return Reflect.set(t, k, v, r) },
		    deleteProperty: function (t, k) {
		      log.push("delete:" + String(k))
		      return Reflect.deleteProperty(t, k)
		    }
		  })
		  Array.prototype.reverse.call(p)
		  checkEval(log.filter(function (e) { return e.indexOf("delete") === 0 || e.indexOf("set") === 0 })
		    .join(","), "set:0,set:3");
});

testCase(1, function () {
var a = [1, , 3, ,]
		  a.reverse();
		  checkEval([a.length, 0 in a, 1 in a, 2 in a, 3 in a, a[1], a[3]].join(","), "4,false,true,false,true,3,1");
});

testCase(2, function () {
checkEval([1, 2, 3].reverse().join(","), "3,2,1");
});

testCase(3, function () {
var a = [, ,]; a.reverse(); checkEval([a.length, 0 in a, 1 in a].join(","), "2,false,false");
});

;__ce.end(undefined);
