/*---
description: lumen tests::loop_chain_name_probe_does_not_clobber_sixth_integer_home
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var width = 6, rowSize = 8;
             function project(u, v, p, div, h, j) {
               var row = j * rowSize;
               var previousRow = (j - 1) * rowSize;
               var prevValue = row - 1;
               var currentRow = row;
               var nextValue = row + 1;
               var nextRow = (j + 1) * rowSize;
               for (var i = 1; i <= width; i++) {
                 div[++currentRow] =
                   h * (u[++nextValue] - u[++prevValue] +
                        v[++nextRow] - v[++previousRow]);
                 p[currentRow] = 0;
               }
             }
             var u = [], v = [], p = [], div = [];
             for (var k = 0; k < 100; k++) {
               u[k] = k * 0.25 + 1;
               v[k] = k * -0.125 + 3;
               p[k] = 9;
               div[k] = 7;
             }
             for (var r = 0; r < 40; r++) project(u, v, p, div, -0.1, 3);
             var out = [];
             for (var n = 24; n <= 30; n++) out.push(div[n] + ':' + p[n]);
             checkEval(out.join('|'), "7:9|0.15000000000000002:0|0.15000000000000002:0|0.15000000000000002:0|0.15000000000000002:0|0.15000000000000002:0|0.15000000000000002:0");

;__ce.end(undefined);
