/*---
description: lumen bytecode::inline_closure::tests::fresh_method_receiver_and_missing_arguments_match_the_generic_binding
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(seed) {
                function leaf(x,missing) {return seed+this.bias+x+(missing===undefined?0:100);}
                function invoke(holder,x) {return holder.fn(x);}
                return {leaf:leaf,invoke:invoke};
            }
            var first=make(3), holder={fn:first.leaf,bias:10};
            function warm(){for(var n=0;n<500;n++) if(first.invoke(holder,4)!==17) throw 'warm';}
            warm(); 'passed'
;

                var next=make(20), holder={fn:next.leaf,bias:30};
                if(next.invoke(holder,4)!==54) throw 'fresh receiver';
                Number.prototype.fn=next.leaf; Number.prototype.bias=40;
                if(next.invoke(7,4)!==64) throw 'boxed receiver';
                checkEval('passed', "passed");
            

                var next=make(20), holder={fn:next.leaf,bias:30};
                if(next.invoke(holder,4)!==54) throw 'fresh receiver';
                Number.prototype.fn=next.leaf; Number.prototype.bias=40;
                if(next.invoke(7,4)!==64) throw 'boxed receiver';
                checkEval('passed', "passed");
            

;__ce.end(undefined);
