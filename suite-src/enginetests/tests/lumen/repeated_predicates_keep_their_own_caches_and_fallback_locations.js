/*---
description: lumen repeated_predicates_keep_their_own_caches_and_fallback_locations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function A() {}
        function B() {}
        function probe(x,y) {
            let mask=0;
            if (x instanceof A) mask+=1;
            if (!(x instanceof B)) mask+=2;
            if (x == y) mask+=4;
            if (x !== y) mask+=8;
            if (x && !y) mask+=16;
            if (x || y) mask+=32;
            return [mask,x===y,x!=y,x instanceof B].join(',');
        }
        const a=new A(), b=new B(), out=[];
        for(let i=0;i<300;i++) {
            probe(a,a); probe(b,a); probe(null,undefined);
        }
        for(const x of [a,b,'',false,NaN,1n,undefined,'abc']) {
            for(const y of [a,b,null,'abc',0,1]) out.push(probe(x,y));
        }
        B.prototype=A.prototype;
        out.push(probe(b,b),probe(a,b));
        let calls=0;
        Object.defineProperty(B,Symbol.hasInstance,{value(x){calls++;return x===b;}});
        out.push(probe(a,b),probe(b,a),calls);
        try { probe({valueOf(){throw 'coercion'}},1); } catch(e) { out.push(e); }
        checkEval(out.join('|'), "39,true,false,false|43,false,true,false|59,false,true,false|43,false,true,false|59,false,true,false|43,false,true,false|40,false,true,true|36,true,false,true|56,false,true,true|40,false,true,true|56,false,true,true|40,false,true,true|42,false,true,false|42,false,true,false|10,false,true,false|42,false,true,false|14,false,false,false|42,false,true,false|42,false,true,false|42,false,true,false|10,false,true,false|42,false,true,false|14,false,false,false|42,false,true,false|42,false,true,false|42,false,true,false|10,false,true,false|42,false,true,false|10,false,true,false|42,false,true,false|42,false,true,false|42,false,true,false|58,false,true,false|42,false,true,false|58,false,true,false|46,false,false,false|42,false,true,false|42,false,true,false|14,false,false,false|42,false,true,false|10,false,true,false|42,false,true,false|42,false,true,false|42,false,true,false|58,false,true,false|38,true,false,false|58,false,true,false|42,false,true,false|38,true,false,false|41,false,true,true|43,false,true,false|40,false,true,true|4|coercion");
    

;__ce.end(undefined);
