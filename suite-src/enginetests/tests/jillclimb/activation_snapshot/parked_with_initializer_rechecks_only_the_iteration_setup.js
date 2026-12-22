/*---
description: jillclimb activation_snapshot::parked_with_initializer_rechecks_only_the_iteration_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const object = { x: 2 };
        function* run() {
            var x = 1;
            with (object) for (var x = (yield 9) in { key: true }) yield x;
            return x;
        }
        const g = run();
        checkEval(g.next().value === 9, "true");

;__ce.end(undefined);
