/*---
description: lumen tests::inline_sloppy_this_primitive_receiver_deopts
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function who() { return typeof this; }
             Number.prototype.who = who;
             function driver(o) { return o.who(); }
             var obj = { who: who };
             for (var i = 0; i < 300; i++) driver(obj);
             checkEval(driver(obj) + ':' + driver(5), "object:object");

;__ce.end(undefined);
