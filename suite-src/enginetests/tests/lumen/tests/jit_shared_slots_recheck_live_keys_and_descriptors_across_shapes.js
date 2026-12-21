/*---
description: lumen tests::jit_shared_slots_recheck_live_keys_and_descriptors_across_shapes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(ok) { if (!ok) throw 'incorrect shared slot'; }
            function read(o) { return o.ab + o.abc + o.kind + o.seven77 + o.eight888; }
            let rows=[];
            for (let i=0; i<32; i++) {
                let o={ab:1, abc:2, kind:i, seven77:4, eight888:5};
                o['extra'+i]=i;
                rows.push(o);
            }
            for(let i=0;i<3000;i++)check(read(rows[i%32])===12+i%32);
            const reordered={az:90, abd:80, kine:70, seven78:60, eight889:50,
                ab:1, abc:2, kind:3, seven77:4, eight888:5};
            check(read(reordered)===15);
            let calls=0;
            const getter={ab:1,abc:2,get kind(){calls++;return 9},seven77:4,eight888:5};
            check(read(getter)===21 && calls===1);
            const child=Object.create({kind:10});
            child.ab=1; child.abc=2; child.kine=88; child.seven77=4; child.eight888=5;
            check(read(child)===22);
            const proxy=new Proxy(rows[0],{get(o,k){calls++;return o[k]}});
            check(read(proxy)===12 && calls===6);
            function write(o,v){'use strict';o.kind=v}
            for(let i=0;i<3000;i++) {
                const row=rows[i%32];
                write(row,i);
                check(row.kind===i);
            }
            write(reordered,42);
            check(reordered.kind===42 && reordered.kine===70);
            let seen=0;
            write({ab:0,abc:0,set kind(v){seen=v}},19);
            check(seen===19);
            write(new Proxy(rows[0],{set(o,k,v){seen=v;return true}}),27);
            check(seen===27);
            const frozen=Object.freeze({ab:0,abc:0,kind:7});
            let threw=false;
            try {write(frozen,3)} catch(e) {threw=e instanceof TypeError}
            check(threw && frozen.kind===7);
            checkEval('ok', "ok");
            

;__ce.end(undefined);
