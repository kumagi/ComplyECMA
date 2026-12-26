/*---
description: ssrlive/javascript map_set_tests::test_map_prototype_methods_have_expected_metadata
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const sizeDesc = Object.getOwnPropertyDescriptor(Map.prototype, "size");
        checkEval(Map.prototype.get.name === "get" &&
        Map.prototype.get.length === 1 &&
        Map.prototype.set.name === "set" &&
        Map.prototype.set.length === 2 &&
        Map.prototype.clear.name === "clear" &&
        Map.prototype.clear.length === 0 &&
        typeof sizeDesc.get === "function" &&
        sizeDesc.get.name === "get size" &&
        sizeDesc.get.length === 0, "true");
    

;__ce.end(undefined);
