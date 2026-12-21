/*---
description: lumen live_numeric_writes_coercion_and_redefinition
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        globalThis.counter=0;
        function count(n) {
            let s=0;
            for(let i=0;i<n;i++) {
                s+=counter++ + ++counter + counter-- + --counter;
                counter = counter + 1;
            }
            return s;
        }
        let r=[count(100),counter];
        counter='21';
        r.push(count(3),counter);
        let value=6,hits=0;
        Object.defineProperty(globalThis,'counter',{
            get(){hits++;return value;},set(x){value=x;}
        });
        r.push(count(4),value,hits);
        function make(x) { return function() { x++; return --x + x++; }; }
        let f=make(1), g=make(50);
        for(let i=0;i<50;i++) r.push(f(),g());
        const fixed=2;
        function fail(){fixed++;}
        for(let i=0;i<3;i++) try {fail();} catch(e){r.push(e.name);}
        checkEval(r.join(','), "20200,100,276,24,136,10,20,2,100,4,102,6,104,8,106,10,108,12,110,14,112,16,114,18,116,20,118,22,120,24,122,26,124,28,126,30,128,32,130,34,132,36,134,38,136,40,138,42,140,44,142,46,144,48,146,50,148,52,150,54,152,56,154,58,156,60,158,62,160,64,162,66,164,68,166,70,168,72,170,74,172,76,174,78,176,80,178,82,180,84,182,86,184,88,186,90,188,92,190,94,192,96,194,98,196,100,198,TypeError,TypeError,TypeError");
    

;__ce.end(undefined);
