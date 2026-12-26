/*---
description: ssrlive/javascript map_set_tests::test_new_map_uses_map_prototype
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Object.getPrototypeOf(new Map()) === Map.prototype, "true");
    

;__ce.end(undefined);
