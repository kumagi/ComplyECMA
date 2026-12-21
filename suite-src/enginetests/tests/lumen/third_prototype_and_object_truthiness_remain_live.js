/*---
description: lumen third_prototype_and_object_truthiness_remain_live
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(a) { if(a) return a.m(); return 0; }
        const root={m(){return 1}}, mid=Object.create(root), p=Object.create(mid);
        const a=Object.create(p), b=Object.create(p);
        b.extra=0;
        let out=[];
        for(let i=0;i<50;i++) out.push(read(i%2?a:b));
        mid.m=function(){return 2};
        out.push(read(a),read(b),read(null));
        delete mid.m;
        Object.defineProperty(root,'m',{get(){return function(){return 3}}});
        out.push(read(a),read(b));
        Object.setPrototypeOf(p,{m(){return 4}});
        out.push(read(a),read(b));
        checkEval(out.join(''), "111111111111111111111111111111111111111111111111112203344");
    

;__ce.end(undefined);
