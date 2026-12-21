/*---
description: go-quickjs TestJSONBatchesAreBounded
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var parts = [];
		for (var i = 0; i < 100000; i++) parts.push('{"id":"i' + i + '","a":"a","b":"b","c":"c","d":"d","e":"e","f":"f","g":"g","h":"h","i":"i"}');
		var doc = "[" + parts.join(",") + "]"; parts = null;
;
checkEval(doc.length, "8788891");
var d = JSON.parse(doc); doc = null; var kept = d.map(function (r) { return r.id; }); checkEval(d = null, "null");

;__ce.end(undefined);
