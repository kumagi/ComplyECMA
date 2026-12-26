/*---
description: ssrlive/javascript functions::test_function_own_prototype_assignment_ignores_inherited_setter
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval((function() {
                let data = "data";
                let setFunc = function(value) { data = value; };
                Object.defineProperty(Function.prototype, "prototype", {
                    get: function() { return 100; },
                    set: setFunc,
                    configurable: true
                });

                let fun = function() {};
                let before = Object.getOwnPropertyDescriptor(fun, "prototype");
                fun.prototype = { marker: 1 };
                let after = Object.getOwnPropertyDescriptor(fun, "prototype");
                delete Function.prototype.prototype;

                return before.writable &&
                    before.enumerable === false &&
                    before.configurable === false &&
                    after.value.marker === 1 &&
                    data === "data";
            })(), "true");
        

;__ce.end(undefined);
