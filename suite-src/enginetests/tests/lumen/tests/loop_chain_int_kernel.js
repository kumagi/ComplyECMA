/*---
description: lumen tests::loop_chain_int_kernel
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function kern(src, dst, x, n) {
               var xl = x & 0x3fff, xh = x >> 14, i = 0, j = 0, c = 0;
               while (--n >= 0) {
                 var l = src[i] & 0x3fff;
                 var h = src[i++] >> 14;
                 var m = xh * l + h * xl;
                 l = xl * l + ((m & 0x3fff) << 14) + dst[j] + c;
                 c = (l >> 28) + (m >> 14) + xh * h;
                 dst[j++] = l & 0xfffffff;
               }
               return c;
             }
             var a = [], b = [];
             for (var k = 0; k < 40; k++) { a[k] = (k * 2654435 + 7) & 0xfffffff; b[k] = 0; }
             var c = 0;
             for (var r = 0; r < 30; r++) c = kern(a, b, 123456789 & 0xfffffff, 40);
             checkEval(c + ':' + b[7] + ':' + b[39], "47611497:91409489:39701699");

;__ce.end(undefined);
