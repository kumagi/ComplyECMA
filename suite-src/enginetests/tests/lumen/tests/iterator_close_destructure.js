/*---
description: lumen tests::iterator_close_destructure
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n=0; var iter={[Symbol.iterator](){return {next(){return {value:n++,done:false}},return(){this.closed=true;return {}}}}}; var [a,b]=iter; a+','+b
;
var closed=false; var iter={[Symbol.iterator](){return {next(){return {value:1,done:false}},return(){closed=true;return {}}}}}; var [a]=iter; checkEval(closed, "true");
var [a,...r]=[1,2,3,4]; checkEval(a+'/'+r.join(','), "1/2,3,4");
var [a,b,c]=[1,2]; checkEval(a+','+b+','+c, "1,2,undefined");
var [x=9]=[]; checkEval(x, "9");
for(var [k,v] of [[1,2],[3,4]]){} checkEval(k+','+v, "3,4");
var [,b]=[1,2]; checkEval(b, "2");

;__ce.end(undefined);
