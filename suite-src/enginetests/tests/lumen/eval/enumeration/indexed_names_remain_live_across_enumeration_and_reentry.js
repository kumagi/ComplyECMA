/*---
description: lumen eval::enumeration::tests::indexed_names_remain_live_across_enumeration_and_reentry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function eq(a,b){if(a!==b)throw new Error(a+' != '+b)} 
            const proto = Object.create(null), o = Object.create(proto);
            for (let n=0; n<64; n++) o['p'+n] = n;
            const saved = Object.keys(o);
            function scan() {
                let sum = 0;
                for (const k in o) sum += o[k];
                return sum;
            }
            for (let n=0; n<20; n++) eq(scan(), 2016);
            let calls = 0;
            for (const k in o) {
                if (k === 'p1') {
                    delete o.p1;
                    proto.p1 = 101;
                    eq(o[k], 101);
                }
                if (k === 'p2') {
                    Object.defineProperty(o, k, {get(){
                        calls++;
                        for (const inner in o) if (inner === 'p5') break;
                        $262.gc();
                        return this.p5;
                    }});
                    eq(o[k], 5);
                }
            }
            eq(calls, 1);
            delete proto.p1;
            o.p1 = 81;
            Object.defineProperty(o, 'p2', {enumerable:false});
            o[Symbol()] = 88;
            const keys = Object.keys(o);
            eq(keys.length, 63); eq(keys[1], 'p3'); eq(keys[62], 'p1');
            eq(Object.entries(o)[62].join(), 'p1,81'); eq(calls, 1);
            Object.defineProperty(o, 'p2', {enumerable:true});
            eq(Object.entries(o)[1].join(), 'p2,5'); eq(calls, 2);
            eq(saved[1], 'p1'); eq(saved[63], 'p63');
        ; checkEval('ok', "ok");

;__ce.end(undefined);
