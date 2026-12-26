/*---
description: ssrlive/javascript iterator_builtin_next::iterator_prototype_symbol_iterator_returns_this_value
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let iteratorPrototype = Object.getPrototypeOf(
            Object.getPrototypeOf([][Symbol.iterator]())
        );
        let getIterator = iteratorPrototype[Symbol.iterator];
        let values = [{}, Symbol(), 4, 4n, true, undefined, null];
        checkEval(values.every(function(value) {
            return getIterator.call(value) === value;
        }), "true");
    

;__ce.end(undefined);
