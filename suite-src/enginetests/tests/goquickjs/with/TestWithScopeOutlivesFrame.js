/*---
description: go-quickjs TestWithScopeOutlivesFrame
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

 function make(a, b) {
   var fs = [];
   with (a) {
     fs.push(() => x, eval("() => x"));
     with (b) fs.push(() => x + y);
     fs.push(() => x);
   }
   with (b) fs.push(eval("() => x"));
   return fs;
 }
 function* delayed(a) {
   with (a) { yield () => x; return x; }
 }
 var a = {x: 1, y: 2}, b = {x: 3};
 var fs = make(a,b), g = delayed(a);
 fs.push(g.next().value);
 for (var i=0; i<100; i++) make({x:i},{x:-i});
 a.x = 4; b.x = 5;
 checkEval(fs.map(f => f()).join() + "," + g.next().value, "4,4,7,4,5,4,4");
 

;__ce.end(undefined);
