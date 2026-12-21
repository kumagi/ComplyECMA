/*---
description: lumen tests::jit_nested_math_validates_all_targets_before_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function distance(x,y){ return Math.floor(Math.sqrt(x*x+y*y)-Math.sqrt(y)/2); }
        function sample(x){ return Math.sqrt((x+Math.random())/(Math.random()+1)); }
        function nested(x){ return Math.floor(Math.sqrt(x)); }
        var hash=0;
        for(var i=0;i<2500;i++) {
            var n=sample(i);
            if(!(n>=Math.sqrt(i/2) && n<=Math.sqrt(i+1))) throw "range";
            hash=(31*hash+distance(i,i%25)+nested(i))|0;
        }
        if(!Object.is(nested(-0),-0) || !Number.isNaN(nested(-1))) throw "specials";
        var saved=Math.sqrt, log=[];
        Object.defineProperty(Math,"sqrt",{configurable:true,get(){log.push("S");return saved;}});
        Object.defineProperty(Math,"floor",{configurable:true,get(){
            log.push("F");return function(x){log.push(x);return x+7;};
        }});
        var result=nested({valueOf(){log.push("V");return 16;}});
        if(result!==11 || log.join()!=="F,S,V,4") throw "lookup order";
        Math.random=function(){log.push("R");return 1;};
        if(sample(7)!==2 || log.join()!=="F,S,V,4,S,R,R") throw "replacement";
        checkEval(hash, "461567578");
    

;__ce.end(undefined);
