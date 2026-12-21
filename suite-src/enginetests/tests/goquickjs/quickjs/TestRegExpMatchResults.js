/*---
description: go-quickjs TestRegExpMatchResults
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = [], a = /b(c)?/.exec("abd"), b = /(?<x>ᶠ)(ᵒ)/.exec("zᶠᵒ"), c = /q/d.exec("pq"), d = /b/.exec("cb");
		a.index = 9; delete a.input; a.extra = 1;
		r.push(JSON.stringify(a), a.index, Object.keys(a).join(), b.index, b.input, b.groups.x, Object.keys(b).join(), JSON.stringify(c.indices), Object.keys(c).join());
		r.push(d.index, d.input, d.groups, Object.keys(d).join(), Object.getOwnPropertyNames(d).join(), JSON.stringify(Object.getOwnPropertyDescriptor(d, "index")));
		checkEval(r.join(" | "), "[\"b\",null] | 9 | 0,1,index,groups,extra | 1 | zᶠᵒ | ᶠ | 0,1,2,index,input,groups | [[1,2]] | 0,index,input,groups,indices | 1 | cb |  | 0,index,input,groups | 0,length,index,input,groups | {\"value\":1,\"writable\":true,\"enumerable\":true,\"configurable\":true}");

;__ce.end(undefined);
