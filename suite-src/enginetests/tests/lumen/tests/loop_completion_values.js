/*---
description: lumen tests::loop_completion_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
for(var i=0;i<3;i++){ i }
;
2; for(var i=0;i<0;i++){ 3 }
;
for(var i=0;i<3;i++){ }
;
var i=0; while(i<3){ i++; i }
;
var i=0; do { i++; i } while(i<3)
;
for(var k of [10,20,30]){ k }
;
for(var k in {a:1,b:2}){ k }
;
checkEval((0, eval)("for(var i=0;i<3;i++){ continue; 99 }"), "undefined");

;__ce.end(undefined);
