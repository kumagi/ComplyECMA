/*---
description: lumen tests::jit_plain_object_templates_move_values_without_aliasing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(i) {
               var child = { value: i };
               return { alpha: 'v' + i, child: child, 0: i + 10, omega: [i] };
             }
             var first = make(1), last, checksum = 0;
             for (var i = 0; i < 2000; i++) {
               last = make(i);
               checksum += last.child.value + last[0] + last.omega[0];
             }
             last.alpha = 'changed'; last.child.value = 99; last.omega[0] = 88;
             checkEval([checksum, first.alpha, first.child.value, first[0], first.omega[0],
              last.alpha, last.child.value, last.omega[0], Object.keys(first).join(',')].join(':'), "6017000:v1:1:11:1:changed:99:88:0,alpha,child,omega");

;__ce.end(undefined);
