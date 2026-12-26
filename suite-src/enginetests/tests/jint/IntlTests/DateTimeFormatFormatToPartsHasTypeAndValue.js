/*---
description: jint IntlTests::DateTimeFormatFormatToPartsHasTypeAndValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var parts = new Intl.DateTimeFormat('en-US').formatToParts(new Date(2024, 0, 15));
            checkEval(parts.length > 0 && parts[0].type !== undefined && parts[0].value !== undefined, "true");
        

;__ce.end(undefined);
