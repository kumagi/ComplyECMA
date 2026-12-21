/*---
description: lumen jit::x64::array_loop::indexed::field_views_guard_owners_and_preserve_sequential_writes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function scatter(other,n) {
            for (let i=0;i<n;i++) {
                this.words[(i*11)&255]=i*511;
                other.bytes[(i*2)+1]=i;
                this.words[i/2+128]=i;
            }
        }
        let buffer=new ArrayBuffer(512);
        let a={scatter,words:new Uint16Array(buffer)},b={bytes:new Uint8Array(buffer)};
        a.scatter(b,512);
        let ref=new ArrayBuffer(512), expected=new Uint16Array(ref), raw=new Uint8Array(ref);
        for(let i=0;i<512;i++){
            expected[(i*11)&255]=i*511;
            raw[i*2+1]=i;
            expected[i/2+128]=i;
        }
        if(expected.join()!==a.words.join())throw 'order';
        let reads=0;
        Object.defineProperty(a,'words',{get(){reads++;return expected;}});
        a.scatter(b,32);
        if(reads!==64)throw 'getter';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
