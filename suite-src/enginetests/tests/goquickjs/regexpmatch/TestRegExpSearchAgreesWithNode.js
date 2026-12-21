/*---
description: go-quickjs TestRegExpSearchAgreesWithNode
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = [], log = []
	var g = /o/g; g.lastIndex = 3
	r.push("foo".search(g), g.lastIndex)
	var y = /o/y; y.lastIndex = 2
	r.push("foo".search(y), y.lastIndex, "oo".search(y), y.lastIndex)
	r.push("abc".search(/x/), "abc".search(/(?:)/), "a😀b".search(/b/u), "ABC".search(/c/i), "abc".search("b"), "a.c".search("."))
	var li = /b/; li.lastIndex = { valueOf() { log.push("valueOf"); return 7 } }
	r.push("abc".search(li), typeof li.lastIndex)
	var nw = /b/; Object.defineProperty(nw, "lastIndex", { writable: false, value: 0 })
	r.push("abc".search(nw))
	var nw2 = /b/; Object.defineProperty(nw2, "lastIndex", { writable: false, value: 1 })
	try { "abc".search(nw2) } catch (e) { r.push(e.name) }
	r.push("x1y".search(/(\d)/), RegExp.$1, RegExp.lastMatch, RegExp.leftContext)
	var sub = new (class extends RegExp { exec(s) { log.push("sub " + s); return super.exec(s) } })("c")
	r.push("abc".search(sub))
	r.push(log.join())
	checkEval(r.join("|"), "1|3|-1|2|0|2|-1|0|3|2|1|0|1|object|1|TypeError|1|1|1|x|2|sub abc");

;__ce.end(undefined);
