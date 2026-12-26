/*---
description: ssrlive/javascript boxed_prototype_debug::debug_boxed_prototype_identity
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        // Attach a marker to Number.prototype and inspect the boxed object's prototype
        Number.prototype.__marker = 'NUM_PROTO_MARKER';
        const boxed = Object(123);
        const protoMarker = boxed.__proto__ && boxed.__proto__.__marker;
        const ctorMarker = Number.prototype.__marker;
        const eq = boxed.__proto__ === Number.prototype;
        checkEval(protoMarker + '|' + ctorMarker + '|' + (eq ? 'EQ' : 'NEQ'), "NUM_PROTO_MARKER|NUM_PROTO_MARKER|EQ");
    

;__ce.end(undefined);
