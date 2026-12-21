/*---
description: go-quickjs TestRegExpNamedGroupsAgreeWithNode
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function d(s) { return /(?<year>\d{4})-(?<month>\d{2})(?:-(?<day>\d{2}))?/.exec(s) }
	d("0000-00-00")
	var a = d("2024-01-15"), b = d("1999-12"), r = []
	r.push(JSON.stringify(a.groups), JSON.stringify(b.groups), Object.keys(b.groups).join(),
	  "day" in b.groups, b.groups.day, Object.getPrototypeOf(a.groups))
	a.groups.extra = 1; delete a.groups.year
	Object.defineProperty(a.groups, "month", { enumerable: false })
	var c = d("2000-02-29")
	r.push(JSON.stringify(a.groups), Object.getOwnPropertyNames(a.groups).join(), JSON.stringify(c.groups))
	Object.freeze(c.groups); c.groups.year = "x"
	r.push(c.groups.year, JSON.stringify(d("1970-01-01").groups), Object.isFrozen(d("1970-01-01").groups),
	  JSON.stringify(Object.getOwnPropertyDescriptor(d("1970-01-01").groups, "month")))
	var z = /(?<z>z)|(?<a>a)(?<m>m)?/
	r.push(JSON.stringify(z.exec("am").groups), JSON.stringify(z.exec("z").groups), Object.keys(z.exec("a").groups).join())
	var dup = /(?<n>x)|(?<n>y)/
	r.push(dup.exec("y").groups.n, dup.exec("x").groups.n, Object.keys(dup.exec("x").groups).join())
	var many = /(?<g1>.)(?<g2>.)(?<g3>.)(?<g4>.)(?<g5>.)(?<g6>.)(?<g7>.)(?<g8>.)(?<g9>.)(?<g10>.)(?<g11>.)?/
	var m1 = many.exec("abcdefghij"), m2 = many.exec("0123456789!")
	m1.groups.g3 = "C"
	r.push(Object.values(m1.groups).join(""), Object.values(m2.groups).join(""), m2.groups.g10, m1.groups.g11)
	var di = /(?<w>\w+) (?<n>\d+)?/d.exec("ab cd")
	r.push(JSON.stringify(di.indices.groups), JSON.stringify(di.groups), Object.getPrototypeOf(di.indices.groups))
	r.push("2024-01-15 and 1999-12-31".replace(/(?<y>\d+)-(?<m>\d+)-(?<d>\d+)/g, "$<d>.$<m>.$<y>$<none>|"))
	r.push("k=v; a=b".replace(/(?<key>\w+)=(?<val>\w+)/g, function () {
	  var g = arguments[arguments.length - 1]; return g.val + ":" + g.key + ":" + Object.keys(g).length }))
	r.push([..."a1b2".matchAll(/(?<l>[a-z])(?<d>\d)/g)].map(m => m.groups.l + m.groups.d).join())
	checkEval(r.join("|"), "{\"year\":\"2024\",\"month\":\"01\",\"day\":\"15\"}|{\"year\":\"1999\",\"month\":\"12\"}|year,month,day|true|||{\"day\":\"15\",\"extra\":1}|month,day,extra|{\"year\":\"2000\",\"month\":\"02\",\"day\":\"29\"}|2000|{\"year\":\"1970\",\"month\":\"01\",\"day\":\"01\"}|false|{\"value\":\"01\",\"writable\":true,\"enumerable\":true,\"configurable\":true}|{\"a\":\"a\",\"m\":\"m\"}|{\"z\":\"z\"}|z,a,m|y|x|n|abCdefghij|0123456789!|9||{\"w\":[0,2]}|{\"w\":\"ab\"}||15.01.2024| and 31.12.1999||v:k:2; b:a:2|a1,b2");

;__ce.end(undefined);
