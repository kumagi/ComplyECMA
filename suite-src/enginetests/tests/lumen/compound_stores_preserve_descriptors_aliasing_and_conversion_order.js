/*---
description: lumen compound_stores_preserve_descriptors_aliasing_and_conversion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function step(o,x) { "use strict"; o.total += x + o.bias; }
        function update(x) { this.total += x >> this.shift; }
        function combine(x,y) { "use strict"; x.bits ^= y.mask << y.shift; x.scale /= y.factor; }
        let x={bits:7,scale:30,mask:3,shift:2,factor:1};
        for(let i=0;i<501;i++) combine(x,x);
        if(x.bits!==11 || x.scale!==30) throw Error("alias");
        let reads=0;
        combine(x,{get mask(){ reads++; x.bits=42; return 2; },shift:1,factor:-0});
        if(reads!==1 || x.bits!==15 || x.scale!==-Infinity) throw Error("order");
        Object.defineProperty(x,"bits",{writable:false});
        try { combine(x,x); throw Error("missing throw"); } catch(e) {
            if(!(e instanceof TypeError)) throw e;
        }
        let o = {total:1, bias:2, shift:2, update};
        for(let i=0; i<300; ++i) { step(o,1); o.update(8); }
        if (o.total !== 1501) throw Error("warm");
        let calls=0;
        step(o,{valueOf(){ ++calls; o.total=10; return 20; }});
        if (o.total !== 1523 || calls !== 1) throw Error("conversion");
        o.total = "prefix";
        step(o,3);
        if(o.total !== "prefix5") throw Error("string");
        o.total = Infinity;
        step(o,-Infinity);
        if(!Number.isNaN(o.total)) throw Error("NaN");
        o.total=40;
        Object.defineProperty(o,"bias",{get(){++calls; o.total=1; return 4;}});
        step(o,5);
        if(o.total !== 49 || calls !== 2) throw Error("get");
        Object.defineProperty(o,"total",{writable:false});
        try { step(o,7); throw Error("missing throw"); } catch(e) {
            if(!(e instanceof TypeError) || calls !== 3) throw e;
        }
        checkEval("passed", "passed");
        

;__ce.end(undefined);
