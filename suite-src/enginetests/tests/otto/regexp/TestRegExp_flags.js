/*---
description: otto regexp::TestRegExp_flags
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = /./i;
            var def = new RegExp(abc);
            checkEval([ abc.multiline == def.multiline, abc.global == def.global, abc.ignoreCase == def.ignoreCase ], "true,true,true");
        

;__ce.end(undefined);
