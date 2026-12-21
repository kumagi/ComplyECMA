/*---
description: lumen tests::object_assign_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=Symbol(); var t={}; var r=Object.assign(t, {a:1}, (function(){var o={};o[s]=2;return o;})()); [r===t, r.a, r[s]].join(',')
;
checkEval(Object.keys(Object.assign({}, null, undefined, {a:1})).join(','), "a");
checkEval(Object.assign({}, new Proxy({a:5}, {})).a, "5");

;__ce.end(undefined);
