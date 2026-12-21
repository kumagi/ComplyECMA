/*---
description: lumen jit::x64::numeric_store::tests::numeric_store_rechecks_late_guards_before_commit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function update(a, b, scale) {
                'use strict';
                var delta = b.p.x * -scale + b.bias;
                a.x += delta * scale;
                a.y -= a.x * b.p.x;
                return [delta, a.x, a.y].join(',');
            }
            let a = {x:1, y:2}, b = {p:a, bias:4}, log=[];
            for (let i=0; i<500; ++i) {
                a.x=1; a.y=2;
                if (update(a,b,2)!=='2,5,-23') throw 'alias';
            }
            b.p = {x:3};
            Object.defineProperty(a,'x',{writable:false});
            try { update(a,b,1); } catch(e) { log.push(e.name); }
            Object.defineProperty(a,'x',{
                get(){log.push('get'); return 10;},
                set(v){log.push('set'+v);}
            });
            log.push(update(a,b,1));
            b.p.x={valueOf(){log.push('coerce'); return 3;}};
            log.push(update(a,b,1));
            Object.defineProperty(b.p,'x',{get(){log.push('throw'); throw 42;}});
            try { update(a,b,1); } catch(e) { log.push(e); }
            log.push(update({y:30,x:'x'}, {p:{x:5},bias:3}, 2));
            checkEval(log.join(';'), "TypeError;get;set11;get;get;1,10,-53;coerce;get;set11;get;coerce;get;1,10,-83;throw;42;-7,x-14,NaN");
        

;__ce.end(undefined);
