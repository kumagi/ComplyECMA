/*---
description: ssrlive/javascript iterator_builtin_next::iterator_prototype_symbol_iterator_has_standard_metadata
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let iteratorPrototype = Object.getPrototypeOf(
            Object.getPrototypeOf([][Symbol.iterator]())
        );
        let descriptor = Object.getOwnPropertyDescriptor(iteratorPrototype, Symbol.iterator);
        checkEval(descriptor.value.name === "[Symbol.iterator]" &&
        descriptor.value.length === 0 &&
        descriptor.writable === true &&
        descriptor.enumerable === false &&
        descriptor.configurable === true, "true");
    

;__ce.end(undefined);
