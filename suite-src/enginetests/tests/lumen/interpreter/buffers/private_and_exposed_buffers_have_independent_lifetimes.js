/*---
description: lumen interpreter::buffers::private_and_exposed_buffers_have_independent_lifetimes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var held = new Uint16Array(4);
        held[0] = 427;
        for (var i = 0; i < 300; i++) void new Float32Array(i);
        'ok'
;

        var saved = Object.getOwnPropertyDescriptor(
            Object.getPrototypeOf(Uint16Array.prototype), 'buffer').get.call(held);
        if (saved !== held.buffer || saved.byteLength !== 8 ||
            saved.maxByteLength !== 8 || saved.resizable) throw Error('identity');
        held = null;
        checkEval('ok', "ok");
    

        if (new Uint16Array(saved)[0] !== 427) throw Error('data');
        saved = null;
        checkEval('ok', "ok");
    

;__ce.end(undefined);
