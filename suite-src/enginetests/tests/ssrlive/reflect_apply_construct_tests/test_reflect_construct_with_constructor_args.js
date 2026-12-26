/*---
description: ssrlive/javascript reflect_apply_construct_tests::test_reflect_construct_with_constructor_args
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        class Person {
            constructor(first, last) { this.first = first; this.last = last; }
            full() { return this.first + ' ' + this.last; }
        }
        let p = Reflect.construct(Person, ['Jane', 'Doe']);
        checkEval(p.full(), "Jane Doe");
    

;__ce.end(undefined);
