/*---
description: otto runtime::TestArguments
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            xyzzy = function() {
                return arguments[0]
            }
            result = xyzzy("xyzzy");
;

            xyzzy = function() {
                arguments[0] = "abcdef"
                return arguments[0]
            }
            checkEval(result = xyzzy("xyzzy"), "abcdef");
        

            xyzzy = function(apple) {
                apple = "abcdef"
                return arguments[0]
            }
            checkEval(result = xyzzy("xyzzy"), "abcdef");
        

            (function(){
                return arguments
            })()
;

            checkEval((function(){
                return arguments.length
            })(), "0");
        

            checkEval((function(){
                return arguments.length
            })(1, 2, 4, 8, 10), "5");
        

;__ce.end(undefined);
