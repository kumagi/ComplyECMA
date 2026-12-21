/*---
description: lumen tests::labelled_continue_while
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var i=0; a: while(i<3){ i++; continue a; } i
;
var i=0; a: do { i++; continue a; } while(i<3); checkEval(i, "3");
var i=0; a: while(i<3){ i++; break a; } checkEval(i, "1");
var i=0; a: do { i++; break a; } while(i<3); checkEval(i, "1");
var log=[]; a: for(var i=0;i<3;i++){ var j=0; while(j<3){ j++; if(j===2) continue a; log.push(i+':'+j);} } checkEval(log.join(','), "0:1,1:1,2:1");
var n=0; a: while(n<3){ n++; var k=0; while(k<5){ k++; continue a; } } checkEval(n, "3");
checkEval((0, eval)("var i=0; a: while(i<3){ i++; if(i<3){ i; continue a; } 42; }"), "42");

;__ce.end(undefined);
