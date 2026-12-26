/*---
description: otto otto::TestShouldError
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {
xyzzy
                throw new TypeError("Nothing happens.")
        
});

;__ce.end(undefined);
