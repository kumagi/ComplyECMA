/*---
description: ssrlive/javascript destructuring_defaults::test_object_parameter_destructuring_with_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f({ smallestUnit = "nanoseconds", largestUnit = "auto", roundingMode = "halfExpand", roundingIncrement = 1 } = {}) {
            return `${smallestUnit}|${largestUnit}|${roundingMode}|${roundingIncrement}`;
        }
        checkEval(f({ largestUnit: "years" }), "nanoseconds|years|halfExpand|1");
    

;__ce.end(undefined);
