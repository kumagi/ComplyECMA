/*---
description: go-quickjs TestRegExpSplitPieces
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = [];
function show(a) { return JSON.stringify(a) + ":" + a.map(function (x) { return x === undefined ? "u" : x.length }).join(",") }
r.push(show("a,b,,c".split(/,/)), show("a1b22c".split(/(\d)(\d)?/)), show("a1b22c".split(/(\d)(\d)?/, 3)), show("abc".split(/(?:)/)));
r.push(show("é,ü,😀,x".split(/,/)), show("whole".split(/,/)), show(",a,".split(/,/)), show("a, b ,c".split(/\s*(,)\s*/, 4)));
var keep = "p-q-r".split(/-/); keep.push("s"); r.push(show(keep), RegExp.lastMatch, RegExp.leftContext, RegExp.rightContext);
checkEval(r.join(";"), "[\"a\",\"b\",\"\",\"c\"]:1,1,0,1;[\"a\",\"1\",null,\"b\",\"2\",\"2\",\"c\"]:1,1,u,1,1,1,1;[\"a\",\"1\",null]:1,1,u;[\"a\",\"b\",\"c\"]:1,1,1;[\"é\",\"ü\",\"\ud83d\ude00\",\"x\"]:1,1,2,1;[\"whole\"]:5;[\"\",\"a\",\"\"]:0,1,0;[\"a\",\",\",\"b\",\",\"]:1,1,1,1;[\"p\",\"q\",\"r\",\"s\"]:1,1,1,1;-;p-q;r");

;__ce.end(undefined);
