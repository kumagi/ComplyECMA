/*---
description: ssrlive/javascript iterator_builtin_next::set_iterator_next_throws_on_primitive_receivers
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let iterator = new Set([1, 2]).values();
        let cases = [false, 1, '', undefined, null, Symbol()];
        checkEval(cases.every(function(value) {
            try {
                iterator.next.call(value);
                return false;
            } catch (err) {
                return err instanceof TypeError;
            }
        }), "true");
    

;__ce.end(undefined);
