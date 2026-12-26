/*---
description: otto otto::TestOtto
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
xyzzy = 2
;
checkEval(xyzzy + 2, "4");
checkEval(xyzzy += 16, "18");
checkEval(xyzzy, "18");

            checkEval((function(){
                return 1
            })(), "1");
        

            checkEval((function(){
                return 1
            }).call(this), "1");
        

            checkEval((function(){
                var result
                (function(){
                    result = -1
                })()
                return result
            })(), "-1");
        

            var abc = 1
            abc || (abc = -1)
            checkEval(abc, "1");
        

            var abc = (function(){ 1 === 1 })();
            checkEval(abc, "undefined");
        

;__ce.end(undefined);
