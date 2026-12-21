/*---
description: lumen tests::assign_destructure_close
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a,b; [a,b]=[1,2]; a+','+b
;
var a,r; [a,...r]=[1,2,3]; checkEval(a+'/'+r.join(','), "1/2,3");
var closed=false,a; var it={[Symbol.iterator](){return {next(){return {value:1,done:false}},return(){closed=true;return {}}}}}; [a]=it; checkEval(closed, "true");
var a,b; [a,,b]=[1,2,3]; checkEval(a+','+b, "1,3");
var x; [x=5]=[]; checkEval(x, "5");

;__ce.end(undefined);
