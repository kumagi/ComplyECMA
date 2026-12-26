/*---
description: jint IntlTests::CollatorCompareWithBaseSensitivity
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var collator = new Intl.Collator('en-US', { sensitivity: 'base' });
            checkEval(collator.compare('a', 'A'), "0");
        

;__ce.end(undefined);
