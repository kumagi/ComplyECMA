/*---
description: lumen eval::enumeration::tests::named_enumeration_rechecks_order_descriptors_and_prototypes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function eq(a,b){if(a!==b)throw new Error(a+' != '+b)} 
            function keys(o) { let out = []; for (const k in o) out.push(k); return out.join(); }
            const proto = Object.create(null), o = Object.create(proto);
            o.z = 1; o.a = 2; o['01'] = 3; o[Symbol()] = 4;
            Object.defineProperty(o, 'hidden', {value:5, configurable:true});
            for (let i=0; i<50; i++) {
                eq(keys(o), 'z,a,01');
                eq(Object.keys(o).join(), 'z,a,01');
                eq(Object.values(o).join(), '1,2,3');
                eq(Object.entries(o).join(), 'z,1,a,2,01,3');
            }
            proto.hidden = 6; proto.extra = 7;
            eq(keys(o), 'z,a,01,extra');
            Object.defineProperty(proto,'extra',{enumerable:false});
            Object.defineProperty(o,'a',{enumerable:false});
            eq(keys(o), 'z,01');
            eq(Object.values(o).join(), '1,3');
            delete o.z; o.z = 8;
            eq(Object.keys(o).join(), '01,z');
            o[4294967295]=9; o[4294967294]=10; o[2]=11;
            eq(keys(o), '2,4294967294,01,z,4294967295');
            eq(Object.values(o).join(), '11,10,3,8,9');
            Object.setPrototypeOf(o, {inherited:1});
            eq(keys(o), '2,4294967294,01,z,4294967295,inherited');
        ; checkEval('ok', "ok");

;__ce.end(undefined);
