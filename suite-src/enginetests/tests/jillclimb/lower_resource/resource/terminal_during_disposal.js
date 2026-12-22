/*---
description: jillclimb lower_resource::resource::terminal_during_disposal
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let n=0;
        try {
            using x={ [Symbol.dispose](){ while(n<100) ++n; } };
        } catch { n=101; } finally { n++; }
        checkEval(n, "101");

;__ce.end(undefined);
