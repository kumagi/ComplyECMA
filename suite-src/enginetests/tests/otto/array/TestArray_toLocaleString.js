/*---
description: otto array::TestArray_toLocaleString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
[ { toLocaleString: undefined } ].toLocaleString();
        
});

;__ce.end(undefined);
