/*---
description: lumen jit::x64::elements::tests::indexed_method_retains_receiver_before_evaluating_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function f(v){return this.x+v;}
            function g(v){return this.x-v;}
            function apply(a,k,b){return a[k](b());}
            function one(){return 1;}
            function check(ok){if(!ok)throw Error("method");}
            var a=[f,g];a.x=41;
            for(var i=0;i<800;++i)check(apply(a,i&1,one)===(i&1?40:42));
            check(apply(a,-0,function(){a[0]=g;return 2;})===43);
            check(apply(a,0,one)===40);
            var trace="";
            Object.setPrototypeOf(a,{get 1(){trace+="g";return f;}});
            delete a[1];
            function arg(){trace+="a";return 5;}
            check(apply(a,1,arg)===46 && trace==="ga");
            Object.defineProperty(a,"0",{get(){trace+="t";throw 19;}});
            try{apply(a,0,arg);}catch(e){check(e===19);}
            check(trace==="gat");
            var p=new Proxy(a,{get(t,k){trace+=k;return k==="x"?17:g;}});
            check(apply(p,{toString(){trace+="k";return "2";}},arg)===12);
            check(trace==="gatk2ax");
            function temporary(){return [function(){return this.length;}][0]();}
            for(var j=0;j<200;++j)check(temporary()===1);
            checkEval(true, "true");
        

;__ce.end(undefined);
