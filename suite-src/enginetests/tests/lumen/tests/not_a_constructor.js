/*---
description: lumen tests::not_a_constructor
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Array(3).length
;
checkEval(new Map([[1,2]]).get(1), "2");
checkEval(typeof new Date(0), "object");
checkEval(new Number(5).valueOf(), "5");
checkEval(new RegExp('a').source, "a");
checkEval(new Int8Array(2).length, "2");
class C{}; checkEval(typeof new C(), "object");
function F(){this.x=1}; checkEval(new F().x, "1");
checkEval(new Error('m').message, "m");

;__ce.end(undefined);
