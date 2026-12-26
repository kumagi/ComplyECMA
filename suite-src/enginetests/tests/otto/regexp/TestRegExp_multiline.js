/*---
description: otto regexp::TestRegExp_multiline
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = /s$/m.exec("pairs\nmakes\tdouble");
            checkEval([ abc.length, abc.index, abc ], "1,4,s");
        

;__ce.end(undefined);
