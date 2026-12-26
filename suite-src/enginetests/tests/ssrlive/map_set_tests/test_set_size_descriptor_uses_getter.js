/*---
description: ssrlive/javascript map_set_tests::test_set_size_descriptor_uses_getter
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const descriptor = Object.getOwnPropertyDescriptor(Set.prototype, "size");
        checkEval(typeof descriptor.get === "function" &&
        descriptor.get.name === "get size" &&
        descriptor.get.length === 0 &&
        descriptor.set === undefined &&
        descriptor.enumerable === false &&
        descriptor.configurable === true, "true");
    

;__ce.end(undefined);
