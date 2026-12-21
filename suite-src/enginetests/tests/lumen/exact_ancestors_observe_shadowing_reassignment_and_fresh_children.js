/*---
description: lumen exact_ancestors_observe_shadowing_reassignment_and_fresh_children
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const make = Function(`
            return function make(value) {
                eval("var x=value");
                return function() {
                    eval("var first=1");
                    return function() {
                        eval("var second=1");
                        const read = (function() {
                            eval("var third=1");
                            return function(){return x()};
                        })();
                        for(let i=0;i<250;i++) if(read()!==value()) throw 'before';
                        eval("var x=function(){return 43;}");
                        if(read()!==43)throw 'shadow';
                        x=value;
                        return read;
                    }();
                }();
            }
        `)();
        const a=make(()=>2), b=make(()=>3);
        for(let i=0;i<250;i++){
            if(a()!==2||b()!==3) throw 'after';
            if(i%50===0)$262.gc();
        }
        checkEval('passed', "passed");
        

;__ce.end(undefined);
