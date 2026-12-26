/*---
description: ssrlive/javascript reflect_apply_construct_tests::test_reflect_construct_with_new_target_parameter
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        class A { constructor(v) { this.v = v } full() { return this.v; } }
        class B {}
        // When `newTarget` is provided, the constructed object's prototype is `newTarget.prototype`.
        // The target constructor body still runs and initializes `this`.
        let o = Reflect.construct(A, [42], B);
        checkEval((o.v === 42)
          && (Object.getPrototypeOf(o) === B.prototype)
          && (o instanceof B)
          && !(o instanceof A), "true");
    

;__ce.end(undefined);
