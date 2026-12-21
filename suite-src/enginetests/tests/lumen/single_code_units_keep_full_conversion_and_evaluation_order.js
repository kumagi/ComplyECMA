/*---
description: lumen single_code_units_keep_full_conversion_and_evaluation_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let calls=0;
        function make(v) { return String.fromCharCode(v) }
        for(let x of [0,255,65535,65.9,-1.9,1e20,NaN,Infinity,0xd800,0xdc00]) {
            const s=make({valueOf(){calls++;return x}});
            if(s.length!==1 || s.charCodeAt(0)!==(x&65535)) throw Error('unit');
        }
        let caught=false;
        try { make(1n) } catch(e) { caught=e instanceof TypeError }
        if(!caught || calls!==10 || String.fromCharCode(0xd83d,0xde00)!=='😀') throw Error('conversion');
        checkEval('ok', "ok");
    

;__ce.end(undefined);
