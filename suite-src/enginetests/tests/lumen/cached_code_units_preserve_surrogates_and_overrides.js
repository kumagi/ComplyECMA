/*---
description: lumen cached_code_units_preserve_surrogates_and_overrides
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(s, k) { return s.charCodeAt(k); }
        let s = "µ".repeat(80) + "😀" + "\udc01";
        for (let i=0; i<240; ++i) {
            if (read(s,80)!==0xd83d || read(s,81)!==0xde00 || read(s,82.9)!==0xdc01 ||
                read(s,NaN)!==181 || read(s,-0.5)!==181 || !Number.isNaN(read(s,Infinity)) ||
                !Number.isNaN(read(s,-1)) || !Number.isNaN(read(s,83))) throw Error("units");
            if(i%8===0) read(String(i).repeat(70)+"ä",1);
        }
        let calls=0;
        if(read(s,{valueOf(){++calls; return 81}})!==0xde00 || calls!==1) throw Error("index");
        const orig = String.prototype.charCodeAt;
        String.prototype.charCodeAt = String.prototype.codePointAt;
        if(read(s,80)!==0x1f600) throw Error("identity");
        String.prototype.charCodeAt = function(){++calls;return 91};
        if(read(s,80)!==91 || calls!==2) throw Error("override");
        String.prototype.charCodeAt = orig;
        if(read(s,80)!==0xd83d) throw Error("restore");
        checkEval("passed", "passed");
        

;__ce.end(undefined);
