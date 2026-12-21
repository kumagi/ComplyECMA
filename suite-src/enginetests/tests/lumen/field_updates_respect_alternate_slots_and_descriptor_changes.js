/*---
description: lumen field_updates_respect_alternate_slots_and_descriptor_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(ok) { if (!ok) throw Error("polymorphic update"); }
            function combine(o) { o.sum += o.x + (o.y >>> o.shift); }
            function set(o) { o.sum = (o.x + o.y) * 2; }
            function compare(o) { if(o.x === o.y) return 1; return 2; }
            const a={sum:0,x:7,y:4,shift:1}, b={sum:0,x:8,y:8,shift:2,z:4};
            const c={shift:2,x:3,sum:1,y:8};
            for(let i=0;i<2000;i++) {
                let o=i%2 ? a : b;
                set(o); combine(o);
                check(o.sum === (i%2 ? 31 : 42) && compare(o)===(i%2 ? 2 : 1));
            }
            set(c); combine(c);
            check(c.sum===27 && c.x===3 && c.shift===2 && c.y===8);
            let effects=0;
            Object.defineProperty(a,"x",{get(){effects++;return 5}});
            combine(a); check(effects===1 && a.sum===38);
            Object.defineProperty(b,"sum",{writable:false});
            combine(b); set(b); check(b.sum===42);
            let obj={}; c.x=c.y=obj; check(compare(c)===1);
            c.x={}; check(compare(c)===2);
            checkEval("passed", "passed");
        

;__ce.end(undefined);
