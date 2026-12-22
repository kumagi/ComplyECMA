/*---
description: jillclimb lower_member::ordinary_identifier_base
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let n = 0;
        let fn = function() { 'use strict'; return this; };
        const o = { fn };
        Object.defineProperty(globalThis, 'g', { get() { ++n; return fn; } });
        checkEval(o.fn() === o && (fn)() === undefined && g?.() === undefined && n === 1, "true");
    

;__ce.end(undefined);
