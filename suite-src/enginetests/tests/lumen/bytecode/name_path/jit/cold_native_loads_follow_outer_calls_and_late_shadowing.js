/*---
description: lumen bytecode::name_path::jit::tests::cold_native_loads_follow_outer_calls_and_late_shadowing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const make = Function(`
                var x = 1;
                function get(n) { 'use strict'; if (this !== undefined) throw 'this'; return n; }
                return function() {
                    eval('var y = 2');
                    // Keep get beyond the immediate parent probe even after x is shadowed.
                    var read = (function() {
                        eval('var inner = 0');
                        return function(){return get(x)};
                    })();
                    for(let i=0;i<500;++i) if(read()!==1) throw 'outer';
                    eval('var x = 3');
                    return read;
                }();
            `);
            const read = make();
            for (let i = 0; i < 500; ++i) {
                if (read() !== 3) throw 'shadow';
                if (i % 100 === 0) $262.gc();
            }
            checkEval('passed', "passed");
        

;__ce.end(undefined);
