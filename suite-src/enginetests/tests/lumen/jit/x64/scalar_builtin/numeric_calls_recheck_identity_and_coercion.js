/*---
description: lumen jit::x64::scalar_builtin::numeric_calls_recheck_identity_and_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function call(holder, n) { return holder.f(n); }
            function plain(f,n) { return f(n); }
            let h={f:parseInt}, log=[];
            for(let j=0;j<500;j++){
                if(call(h,j+0.4)!==j || plain(Math.abs,-j)!==j)throw j;
            }
            log.push(call(h,1e-7),Object.is(call(h,-0),0), Object.is(call(h,-0.3),-0));
            h.f=Math.sin;
            log.push(Object.is(call(h,-0),-0));
            log.push(call(h,{valueOf(){log.push('value');h.f=Math.cos;return 0}}));
            log.push(call(h,0));
            h.f=function(n){return this===h ? n+9 : 0};
            log.push(call(h,1));
            h.f=Math.abs;
            try{call(h,Symbol())}catch(e){log.push(e.name)}
            try{plain(parseInt,{toString(){throw 42}})}catch(e){log.push(e)}
            checkEval(log.join(','), "1,true,true,true,value,0,1,10,TypeError,42");
        

;__ce.end(undefined);
