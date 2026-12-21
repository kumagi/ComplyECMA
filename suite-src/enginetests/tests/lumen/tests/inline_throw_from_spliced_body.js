/*---
description: lumen tests::inline_throw_from_spliced_body
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function pick(arr, i) { return arr[i].x; }
             var o = { pick: pick };
             var arr = [{ x: 1 }, { x: 2 }];
             function driver(o, i) { return o.pick(arr, i); }
             var s = 0;
             for (var i = 0; i < 300; i++) s += driver(o, i & 1);
             var caught = '';
             try { driver(o, 7); } catch (e) { caught = e instanceof TypeError; }
             checkEval(s + ':' + caught, "450:true");

;__ce.end(undefined);
