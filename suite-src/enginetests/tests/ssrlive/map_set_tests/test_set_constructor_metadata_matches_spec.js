/*---
description: ssrlive/javascript map_set_tests::test_set_constructor_metadata_matches_spec
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const globalDesc = Object.getOwnPropertyDescriptor(this, "Set");
        const speciesDesc = Object.getOwnPropertyDescriptor(Set, Symbol.species);
        checkEval(Set.name === "Set" &&
        Set.length === 0 &&
        globalDesc &&
        globalDesc.writable === true &&
        globalDesc.enumerable === false &&
        globalDesc.configurable === true &&
        Object.getPrototypeOf(Set) === Function.prototype &&
        speciesDesc &&
        typeof speciesDesc.get === "function" &&
        speciesDesc.get.name === "get [Symbol.species]" &&
        speciesDesc.get.length === 0 &&
        speciesDesc.set === undefined &&
        speciesDesc.enumerable === false &&
        speciesDesc.configurable === true &&
        Set[Symbol.species] === Set, "true");
    

;__ce.end(undefined);
