/*---
description: lumen bytecode::inline_closure::tests::changed_function_environment_and_callable_kind_use_the_original_call
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(seed) {
                function leaf(x) {return seed+x;}
                function invoke(f,x) {return f(x);}
                return {leaf:leaf,invoke:invoke};
            }
            var first=make(3), second=make(20);
            function warm() {for(var n=0;n<500;n++) if(first.invoke(first.leaf,4)!==7) throw 'warm';}
            warm(); 'passed'
;

                if(first.invoke(second.leaf,4)!==24) throw 'foreign environment';
                if(first.invoke(function(x){return 50+x;},4)!==54) throw 'foreign AST';
                var count=0;
                var proxy=new Proxy(first.leaf,{apply:function(f,t,args){count++;return 90;}});
                if(first.invoke(proxy,4)!==90 || count!==1) throw 'proxy';
                if(first.invoke(second.leaf.bind(null),4)!==24) throw 'bound';
                var rejected=false;
                try {first.invoke(class C {},4);} catch(e) {rejected=e instanceof TypeError;}
                if(!rejected) throw 'class call';
                checkEval('passed', "passed");
            

                if(first.invoke(second.leaf,4)!==24) throw 'foreign environment';
                if(first.invoke(function(x){return 50+x;},4)!==54) throw 'foreign AST';
                var count=0;
                var proxy=new Proxy(first.leaf,{apply:function(f,t,args){count++;return 90;}});
                if(first.invoke(proxy,4)!==90 || count!==1) throw 'proxy';
                if(first.invoke(second.leaf.bind(null),4)!==24) throw 'bound';
                var rejected=false;
                try {first.invoke(class C {},4);} catch(e) {rejected=e instanceof TypeError;}
                if(!rejected) throw 'class call';
                checkEval('passed', "passed");
            

;__ce.end(undefined);
