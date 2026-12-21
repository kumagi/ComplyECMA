/*---
description: lumen bytecode::inline_closure::tests::inlined_free_reads_follow_the_callee_and_observe_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(captured) {
                function target(x) { 'use strict'; if(this!==undefined) throw 'receiver'; return x; }
                return {wrap:function(o){return target(o.read(captured));},
                        set:function(x){captured=x;}};
            }
            var one=make(10), two=make(20), plain={read:function(x){return x;}};
            function drive(fn,o,captured) {return fn(o);}
            function warm(){for(var i=0;i<500;i++) if(drive(one.wrap,plain,99)!==10) throw 'warm';}
            warm(); 'passed'
;

                one.set(10);
                if(drive(two.wrap,plain,99)!==20) throw 'other closure';
                var side={get read(){one.set(42n);return plain.read;}};
                if(drive(one.wrap,side,99)!==42n) throw 'stale binding';
                var caught=false;
                try {drive(one.wrap,{get read(){throw 7;}},99);} catch(e){caught=e===7;}
                one.set(plain);
                if(!caught || drive(one.wrap,plain,99)!==plain) throw 'unwind';
                checkEval('passed', "passed");
            

                one.set(10);
                if(drive(two.wrap,plain,99)!==20) throw 'other closure';
                var side={get read(){one.set(42n);return plain.read;}};
                if(drive(one.wrap,side,99)!==42n) throw 'stale binding';
                var caught=false;
                try {drive(one.wrap,{get read(){throw 7;}},99);} catch(e){caught=e===7;}
                one.set(plain);
                if(!caught || drive(one.wrap,plain,99)!==plain) throw 'unwind';
                checkEval('passed', "passed");
            

;__ce.end(undefined);
