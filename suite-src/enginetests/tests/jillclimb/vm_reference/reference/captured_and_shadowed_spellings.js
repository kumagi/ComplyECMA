/*---
description: jillclimb vm_reference::reference::captured_and_shadowed_spellings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let value\u{10400} = 3;
        function read(value\u{10400}) {
            let value\u{10401} = 9;
            const captured = () => value\u{10400};
            {
                let value\u{10400} = 7;
                value\u{10401} += captured();
                if (value\u{10400} !== 7) return false;
            }
            try { typeof value\u{10400}; let value\u{10400}; return false; }
            catch (e) { return e instanceof ReferenceError && value\u{10401} === 14; }
        }
        checkEval(read(5) && value\u{10400} === 3, "true");

;__ce.end(undefined);
