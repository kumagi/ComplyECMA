/*---
description: lumen literal_values_remain_immutable_across_calls_and_snapshot_execution
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function literal() { return 'original'; }
        function grow() { let s='λ💡'; for(let i=0;i<20;i++) s+='x'; return s; }
        function template() { return `head${'λ'}tail`; }
        for(let call=0;call<100;call++) {
            let a=literal(), b=a; a+=' changed';
            if(a!=='original changed' || b!=='original' || literal()!=='original') throw 'literal mutated';
            if(grow()!=='λ💡'+'x'.repeat(20)) throw 'accumulator mutated';
            let t=template(); t+='!';
            if(template()!=='headλtail') throw 'template mutated';
            let lone='\uD800'; lone+='x';
            if(lone.charCodeAt(0)!==0xD800 || lone.length!==2 || '\uD800'.length!==1) throw 'surrogate mutated';
        }
        checkEval('passed', "passed");
    

;__ce.end(undefined);
