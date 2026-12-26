/*---
description: ssrlive/javascript map_set_tests::test_map_methods_reject_weakmap_receiver_and_use_same_value_zero
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const map = new Map();
        map.set(NaN, 1);
        let weakMapRejected = false;
        try {
          Map.prototype.get.call(new WeakMap(), {});
        } catch (err) {
          weakMapRejected = err instanceof TypeError;
        }
        checkEval(weakMapRejected && map.get(NaN) === 1 && map.has(NaN) === true, "true");
    

;__ce.end(undefined);
