/*---
description: lumen borrowed_type_and_identity_comparisons_keep_checked_fallbacks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function test(x) {
            var result=typeof x === "number" ? 1 : 0;
            if (typeof x != "boolean") result+=2;
            if (typeof x == "string") result+=4;
            if (typeof x === "bigint") result+=8;
            if (typeof x !== "symbol") result+=16;
            return [result,typeof x === "object",typeof x === "function"].join(",");
        }
        function same(a,b){ if(a.x===b.x)return 1;return 0; }
        function diff(a,b){ if(a.x!==b.x)return 1;return 0; }
        function neg(a,b){ if(!(a===b))return 1;return 0; }
        var item={}, a={x:item}, b={x:item}, hits=0, seen=[];
        for(var n=0;n<100;n++){test(n);same(a,b);diff(a,b);neg(a,b);}
        var values=[item,{},null,undefined,NaN,0,-0,42,true,"a",Symbol(),1n,test];
        for(var i=0;i<values.length;i++){
            b.x=values[i];
            seen.push(test(b.x),same(a,b),diff(a,b),neg(a.x,b.x));
        }
        Object.defineProperty(b,"x",{get:function(){hits++;return item;}});
        seen.push(same(a,b),diff(a,b),hits);
        function tdz(){try{return typeof late === "string";}catch(e){return e.name;}let late;}
        seen.push(tdz());
        checkEval(seen.join("/"), "18,true,false/1/0/0/18,true,false/0/1/1/18,true,false/0/1/1/18,false,false/0/1/1/19,false,false/0/1/1/19,false,false/0/1/1/19,false,false/0/1/1/19,false,false/0/1/1/16,false,false/0/1/1/22,false,false/0/1/1/2,false,false/0/1/1/26,false,false/0/1/1/18,false,true/0/1/1/1/0/2/ReferenceError");
        

;__ce.end(undefined);
