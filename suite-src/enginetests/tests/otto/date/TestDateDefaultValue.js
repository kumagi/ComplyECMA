/*---
description: otto date::TestDateDefaultValue
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var date = new Date();
        checkEval(date + 0 === date.toString() + "0", "true");
    

;__ce.end(undefined);
