/*---
description: otto global::TestGlobalError
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            [ TypeError.length, TypeError(), TypeError("Nothing happens.") ];
;

            checkEval([ URIError.length, URIError(), URIError("Nothing happens.") ], "1,URIError,URIError: Nothing happens.");
        

;__ce.end(undefined);
