/*---
description: lumen tests::jit_direct_calls_support_wide_argument_lists
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function sum12(a,b,c,d,e,f,g,h,i,j,k,l) {
               return a+b+c+d+e+f+g+h+i+j+k+l;
             }
             function wrap12(a,b,c,d,e,f,g,h,i,j,k,l) {
               return sum12(a,b,c,d,e,f,g,h,i,j,k,l);
             }
             var obj = {
               base: 100,
               join12: function(a,b,c,d,e,f,g,h,i,j,k,l) {
                 if (a === 'throw') throw new Error(k.tag);
                 return this.base + ':' + a.tag+b.tag+c.tag+d.tag+e.tag+f.tag+
                        g.tag+h.tag+i.tag+j.tag+k.tag+l.tag;
               }
             };
             var nums = 0, text = '';
             for (var r = 0; r < 500; r++) {
               nums = wrap12(1,2,3,4,5,6,7,8,9,10,11,12);
               text = obj.join12({tag:'a'},{tag:'b'},{tag:'c'},{tag:'d'},
                                 {tag:'e'},{tag:'f'},{tag:'g'},{tag:'h'},
                                 {tag:'i'},{tag:'j'},{tag:'k'},{tag:'l'});
             }
             var caught;
             try { obj.join12('throw',{tag:'b'},{tag:'c'},{tag:'d'},
                              {tag:'e'},{tag:'f'},{tag:'g'},{tag:'h'},
                              {tag:'i'},{tag:'j'},{tag:'boom'},{tag:'l'}); }
             catch (e) { caught = e.message; }
             checkEval(nums + '|' + text + '|' + caught, "78|100:abcdefghijkl|boom");

;__ce.end(undefined);
