/*---
description: lumen tests::jit_map_preserves_full_arguments_and_lexical_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const a=[1,2,3];
            function run(k) {
                const lexical=a.map(x=>this.n+x+arguments[0], {n:100});
                const rest=a.map((...args)=>args[2]===a && args[1]);
                const ordinary=a.map(function(x){return this.n+x+arguments.length}, {n:2});
                const proxy=a.map(new Proxy(x=>x, {apply(t,self,args){
                    return self.n+args.length+args[1];
                }}), {n:10});
                return [lexical,rest,ordinary,proxy].join('|');
            }
            checkEval(run.call({n:4}, 5), "10,11,12|0,1,2|6,7,8|13,14,15");
        

;__ce.end(undefined);
