/*---
description: otto number::TestNumber_toLocaleString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([
                new Number(4510).toLocaleString(),
                new Number(4510).toLocaleString('en-US'),
				new Number(4510).toLocaleString('nl-NL')
            ], "4,510,4,510,4.510");
        

;__ce.end(undefined);
