/*---
description: otto object::TestObject_defineProperty
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            (function(abc, def, ghi){
                Object.defineProperty(arguments, "0", {
                    enumerable: false
                });
                return true;
            })(0, 1, 2);
;

            var abc = {};
            abc.def = 3.14; // Default: writable: true, enumerable: true, configurable: true

            Object.defineProperty(abc, "def", {
                value: 42
            });

            var ghi = Object.getOwnPropertyDescriptor(abc, "def");
            checkEval([ ghi.value, ghi.writable, ghi.enumerable, ghi.configurable ], "42,true,true,true");
        

            var abc = [];
            Object.defineProperty(abc, "0", { writable: false });
            checkEval(0 in abc, "true");
        

            abc = {
                def: 42
            };
            Object.defineProperty(abc, "def", { writable: false });
            checkEval(abc.def, "42");
        

            var abc = { def: 1 };
            Object.defineProperty(abc, "def", { enumerable: false });
            var ghi = Object.getOwnPropertyDescriptor(abc, "def");
            abc.def = 2;
            checkEval([ ghi.value, ghi.writable, ghi.enumerable, ghi.configurable, abc.def ], "1,true,false,true,2");
        

            var abc = { def: 1 };
            Object.defineProperty(abc, "def", { configurable: false });
            var ghi = Object.getOwnPropertyDescriptor(abc, "def");
            abc.def = 2;
            checkEval([ ghi.writable, ghi.enumerable, ghi.configurable, abc.def ], "true,true,false,2");
        

            var abc = {};
            Object.defineProperty(abc, "def", { value: 1, writable: false, configurable: true });
            Object.defineProperty(abc, "def", { enumerable: true });
            var ghi = Object.getOwnPropertyDescriptor(abc, "def");
            checkEval([ ghi.writable, ghi.enumerable, ghi.configurable ], "false,true,true");
        

            var abc = {};
            Object.defineProperty(abc, "def", { get: function() { return 7; }, configurable: true });
            Object.defineProperty(abc, "def", { enumerable: true });
            var ghi = Object.getOwnPropertyDescriptor(abc, "def");
            checkEval([ abc.def, typeof ghi.get, "writable" in ghi, ghi.enumerable ], "7,function,false,true");
        

            var abc = [ 1 ];
            Object.defineProperty(abc, "0", { enumerable: false });
            abc[0] = 2;
            checkEval([ abc[0], Object.getOwnPropertyDescriptor(abc, "0").writable ], "2,true");
        

            checkEval((function(){
                Object.defineProperty(arguments, "0", { enumerable: false });
                arguments[0] = 5;
                return [ arguments[0], Object.getOwnPropertyDescriptor(arguments, "0").writable ];
            })(1), "5,true");
        

;__ce.end(undefined);
