/*---
description: otto runtime::TestFunction_
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            result = 2
            xyzzy = function() {
                result += 1
            }
            xyzzy()
            result;
;

            xyzzy = function() {
                return 1
            }
            checkEval(result = xyzzy(), "1");
        

            xyzzy = function() {}
            result = xyzzy()
;

            xyzzy = function() {
                return 64
                return 1
            }
            checkEval(result = xyzzy(), "64");
        

            result = 4
            xyzzy = function() {
                result = 2
            }
            xyzzy();
            checkEval(result, "2");
        

            result = 4
            xyzzy = function() {
                var result
                result = 2
            }
            xyzzy();
            checkEval(result, "4");
        

            xyzzy = function() {
                var result = 4
                return result
            }
            checkEval(result = xyzzy(), "4");
        

            xyzzy = function() {
                    function test() {
                        var result = 1
                    return result
                }
                    return test() + 1
                }
            checkEval(result = xyzzy() + 1, "3");
        

            xyzzy = function() {
                function test() {
                    var result = 1
                    return result
                }
                _xyzzy = 2
                    var result = _xyzzy + test() + 1
                    return result
            }
            result = xyzzy() + 1;
            checkEval([ result, _xyzzy ], "5,2");
        

            xyzzy = function(apple) {
                return 1
            }
            checkEval(result = xyzzy(1), "1");
        

            xyzzy = function(apple) {
                return apple + 1
            }
            checkEval(result = xyzzy(2), "3");
        

            {
                result = 1
                result += 1;
            }
;

            var global = 1
            outer = function() {
                var global = 2
                var inner = function(){
                    return global
                }
                return inner()
            }
            checkEval(result = outer(), "2");
        

            var apple = 1
            var banana = function() {
                return apple
            }
            var cherry = function() {
                var apple = 2
                return banana()
            }
            checkEval(result = cherry(), "1");
        

            function xyz() {
            };
            checkEval(delete xyz, "false");
        

            var abc = function __factorial(def){
                if (def === 1) {
                    return def;
                } else {
                    return __factorial(def-1)*def;
                }
            };
            checkEval(abc(3), "6");
        

;__ce.end(undefined);
