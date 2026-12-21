/*---
description: lumen tests::jit_local_equality_branch_preserves_coercion_and_htmldda
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function ne(a,b){if(a!=b)return 1;return 0;}
             function eq(a,b){if(a==b)return 1;return 0;}
             function sne(a,b){if(a!==b)return 1;return 0;}
             function seq(a,b){if(a===b)return 1;return 0;}
             var a={}, b={};
             for(var i=0;i<600;i++){
               ne(a,null); ne(a,b); eq(a,a); sne(a,null); seq(a,a);
             }
             var coercions=0;
             var c={valueOf:function(){coercions++;return 7;}};
             checkEval([ne(a,a),ne(a,b),ne(a,null),ne(null,undefined),ne(null,0),
              ne($262.IsHTMLDDA,null),ne(c,7),coercions,
              eq(a,a),eq(a,b),eq($262.IsHTMLDDA,null),
              sne(a,a),sne(a,b),sne(null,undefined),
              seq(a,a),seq(a,b),seq(null,undefined)].join(':'), "0:1:1:0:1:0:0:1:1:0:1:0:1:1:1:0:0");

;__ce.end(undefined);
