/*---
description: ssrlive/javascript map_set_tests::test_map_constructor_metadata_matches_spec
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const globalDesc = Object.getOwnPropertyDescriptor(this, "Map");
        const speciesDesc = Object.getOwnPropertyDescriptor(Map, Symbol.species);
        checkEval(Map.name === "Map" &&
        Map.length === 0 &&
        globalDesc &&
        globalDesc.writable === true &&
        globalDesc.enumerable === false &&
        globalDesc.configurable === true &&
        Object.getPrototypeOf(Map) === Function.prototype &&
        speciesDesc &&
        typeof speciesDesc.get === "function" &&
        speciesDesc.get.name === "get [Symbol.species]" &&
        speciesDesc.get.length === 0 &&
        speciesDesc.set === undefined &&
        speciesDesc.enumerable === false &&
        speciesDesc.configurable === true &&
        Map[Symbol.species] === Map, "true");
    

;__ce.end(undefined);
