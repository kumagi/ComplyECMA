/*---
description: lumen eval::numeric_for::tests::borrowed_fields_handle_cycles_tags_and_observable_misses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                const obj = {x:2}; obj.self=obj;
                const rows = [obj, obj, {self:{x:3}}];
                let n=0;
                for (const r of rows) n += r.self.x;
                if (n!==7) throw 'cycle';
                let calls=0, seen;
                const proto = {get x(){calls++; seen=n; $262.gc(); return 4;}};
                rows[1]={self:Object.create(proto)};
                rows[2].self=new Proxy({x:5},{get(t,k){calls++;return t[k]}});
                n=0;
                for (const r of rows) n += r.self.x;
                if (n!==11 || calls!==2 || seen!==2) throw 'observability';
                n=0;
                for (const r of [{x:1},{x:'2'},{x:null},{x:false}]) n += r.x;
                if(n!=='12nullfalse') throw 'coercion';
                n=1;
                for (const r of [{x:-0}]) n *= r.x;
                if(!Object.is(n,-0)) throw 'negative zero';
                n=0;
                for (const r of [{x:NaN},{x:1}]) n += r.x;
                if(!Number.isNaN(n)) throw 'NaN';
                checkEval('ok', "ok");
            

;__ce.end(undefined);
