/*---
description: lumen fixed_buffer_publication_keeps_brand_aliases_and_transfer
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function assert(b){if(!b)throw Error("buffer")}
            class Words extends Uint16Array {}
            const a=new Words(5);
            a[2]=79; Object.preventExtensions(a);
            const b=a.subarray(2);
            const saved=b.buffer;
            assert(a.buffer===saved && saved instanceof ArrayBuffer);
            assert(saved.byteLength===10 && saved.maxByteLength===10 && !saved.resizable);
            assert(a.buffer!==new Words(5).buffer && b[0]===79);
            b[0]=81; assert(a[2]===81);
            const c=saved.transfer();
            assert(b.length===0 && a.length===0 && a.buffer===saved && saved.detached);
            assert(new Uint16Array(c)[2]===81);
            const empty=new Uint8Array(0);
            assert(empty.buffer.byteLength===0 && empty.buffer===empty.buffer);
            const r=new ArrayBuffer(4,{maxByteLength:12});
            const tracking=new Uint8Array(r);
            assert(!Reflect.preventExtensions(tracking) && tracking.buffer===r);
            r.resize(9); assert(tracking.length===9);
            checkEval("ok", "ok");
        

;__ce.end(undefined);
