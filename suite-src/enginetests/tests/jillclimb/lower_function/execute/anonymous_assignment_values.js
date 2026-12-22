/*---
description: jillclimb lower_function::execute::anonymous_assignment_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x, y;
        [(x) = () => 1, y = (() => 2)] = [];
        const a = (0, () => 3);
        const b = true ? (() => 4) : null;
        checkEval(x.name === '' && y.name === 'y' &&
            Object.getOwnPropertyDescriptor(a, 'name').value === '' &&
            Object.getOwnPropertyDescriptor(b, 'name').value === '', "true");

;__ce.end(undefined);
