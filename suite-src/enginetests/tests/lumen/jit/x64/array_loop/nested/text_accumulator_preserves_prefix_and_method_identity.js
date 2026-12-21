/*---
description: lumen jit::x64::array_loop::nested::text_accumulator_preserves_prefix_and_method_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function label(chars, indices,n) {
            var result='prefix:',i=0;
            if (n<0) return '';
            while(i<n){
                result+=chars.charAt(indices[i]);
                ++i;
            }
            return result;
        }
;
if(label('abcd',[3,0,2],3)!=='prefix:dac')throw 1
;
checkEval((0, eval)("\n        if(label('aé',[0,1],2)!=='prefix:aé')throw 2;\n        if(label('ab',[0,9,1],3)!=='prefix:ab')throw 3;\n        var calls=0;\n        String.prototype.charAt=function(){calls++;return 'Q'};\n        if(label('ab',[0,1],2)!=='prefix:QQ'||calls!==2)throw 4;\n    "), "undefined");

;__ce.end(undefined);
