/*---
description: otto string::TestString_replace
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc_abc".replace(/abc/, "$&123")
;
checkEval("abc_abc".replace(/abc/g, "$&123"), "abc123_abc123");
checkEval("abc_abc_".replace(/abc/g, "$&123"), "abc123_abc123_");
checkEval("_abc_abc_".replace(/abc/g, "$&123"), "_abc123_abc123_");
checkEval("abc".replace(/abc/, "$&123"), "abc123");
checkEval("abc_".replace(/abc/, "$&123"), "abc123_");
checkEval("^abc$".replace(/abc/, "$`def"), "^^def$");
checkEval("^abc$".replace(/abc/, "def$`"), "^def^$");
checkEval("_abc_abd_".replace(/ab(c|d)/g, "$1"), "_c_d_");

            checkEval("_abc_abd_".replace(/ab(c|d)/g, function(){
            }), "_undefined_undefined_");
        
checkEval("b".replace(/(a)?(b)?/, "_$1_"), "__");

            checkEval("b".replace(/(a)?(b)?/, function(a, b, c, d, e, f){
                return [a, b, c, d, e, f]
            }), "b,,b,0,b,");
        

            var abc = 'She sells seashells by the seashore.';
            var def = /sh/;
            checkEval([ abc.replace(def, "$'" + 'sch') ], "She sells seaells by the seashore.schells by the seashore.");
        

;__ce.end(undefined);
