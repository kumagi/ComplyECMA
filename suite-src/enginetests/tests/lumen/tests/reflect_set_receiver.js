/*---
description: lumen tests::reflect_set_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t={}, r={}; Reflect.set(t,'x',5,r); [t.hasOwnProperty('x'), r.x].join(',')
;
var t=Object.defineProperty({}, 'x', {value:1, writable:false}); checkEval(Reflect.set(t,'x',2), "false");
var got; var proto={set p(v){got=this;}}; var r=Object.create(proto); Reflect.set(r,'p',1,r); checkEval(got===r, "true");

;__ce.end(undefined);
