/*---
description: lumen tests::jit_moved_frames_preserve_activations_and_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(x) {
               return function step(y) { x = x + y; return x; };
             }
             function makeArrow(x) {
               return (y) => this.base + x + y;
             }
             function args(a) {
               return arguments.length + ':' + arguments[0] + ':' + arguments[2];
             }
             function hot(n) {
               var sum = 0, keep;
               for (var i = 0; i < n; i++) {
                 keep = make(i);
                 sum = sum + keep(1) + keep(2);
               }
               var obj = { base: 40, makeArrow: makeArrow };
               var arrow = obj.makeArrow(2);
               return sum + ':' + keep(3) + ':' + arrow(5) + ':' + args(7, 8, 9);
             }
             var out;
             for (var r = 0; r < 80; r++) out = hot(40);
             checkEval(out, "1720:45:47:3:7:9");

;__ce.end(undefined);
