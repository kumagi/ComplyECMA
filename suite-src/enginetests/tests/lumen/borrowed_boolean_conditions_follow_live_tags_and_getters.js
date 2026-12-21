/*---
description: lumen borrowed_boolean_conditions_follow_live_tags_and_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function yes(o) { if (o.on) return 1; return 0; }
        function no(o) { if (!o.on) return 2; return 0; }
        const o={on:true};
        let sum=0, calls=0;
        for(let i=0;i<1000;i++) {
            o.on=i%3===0;
            sum+=yes(o)+no(o);
        }
        const result=[sum];
        for (const v of [true,false,null,undefined,{},0,1,NaN,"","x"]) {
            o.on=v;
            result.push(yes(o),no(o));
        }
        Object.defineProperty(o,"on",{get(){return ++calls===1}});
        checkEval(result.concat([yes(o),no(o),calls]).join("/"), "1666/1/0/0/2/0/2/0/2/1/0/0/2/1/0/0/2/0/2/1/0/1/2/2");
        

;__ce.end(undefined);
