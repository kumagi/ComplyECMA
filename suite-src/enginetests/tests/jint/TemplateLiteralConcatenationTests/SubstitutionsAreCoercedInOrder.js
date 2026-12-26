/*---
description: jint TemplateLiteralConcatenationTests::SubstitutionsAreCoercedInOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var big = 'z'.repeat(1000);
function v(name, text) { log.push('get ' + name); return { toString() { log.push('str ' + name); return text; } }; }
;
checkEval(`${v('a', big)}-${(log.push('get b'), big)}-${v('c', 'c')}`.length, "2003");
checkEval(log.join(), "get a,str a,get b,get c,str c");

;__ce.end(undefined);
