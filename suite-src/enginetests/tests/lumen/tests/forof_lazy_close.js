/*---
description: lumen tests::forof_lazy_close
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var closed=false; var it={[Symbol.iterator](){return {next(){return {value:1,done:false}},return(){closed=true;return {}}}}}; for(var x of it){break;} closed
;
var s=0; for(var x of [1,2,3]){s+=x} checkEval(s, "6");
var s=0; for(var x of [1,2,3,4,5]){ if(x>3)break; s+=x } checkEval(s, "6");
var n=0; var it={[Symbol.iterator](){return {next(){return {value:n++,done:n>1000000000}}}}}; var c=0; for(var x of it){c++; if(c>=3)break;} checkEval(c, "3");
var r=''; for(var k of 'abc'){r+=k} checkEval(r, "abc");

;__ce.end(undefined);
