/*---
description: ssrlive/javascript boxed_prototype_compare::compare_proto_and_instanceof
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const n = Object(123);
        const protoEq = (n.__proto__ === Number.prototype) ? 'EQ' : 'NEQ';
        const inst = (n instanceof Number) ? 'I' : 'N';
        checkEval(protoEq + '|' + inst, "EQ|I");
    

;__ce.end(undefined);
