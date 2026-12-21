/*---
description: lumen bytecode::inline_closure::tests::inserted_binding_shadows_the_original_inline_read
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function drive(fn,o) {return fn(o);}
            function warm(read,plain,expected) {
                for(var i=0;i<500;i++) if(drive(read,plain)!==expected) throw 'shadow';
            }
            function outer(value) {
                function inner() {
                    var read=function(o){return o.f(value);};
                    var plain={f:function(x){return x;}};
                    warm(read,plain,10);
                    eval("var value=24");
                    warm(read,plain,24);
                }
                inner();
            }
            outer(10); checkEval('passed', "passed");
        

;__ce.end(undefined);
