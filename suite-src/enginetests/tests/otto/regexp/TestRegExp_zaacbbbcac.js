/*---
description: otto regexp::TestRegExp_zaacbbbcac
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = /(z)((a+)?(b+)?(c))*/.exec("zaacbbbcac");
            checkEval([ abc.length, abc.index, abc ], "6,0,zaacbbbcac,z,ac,a,,c");
        

;__ce.end(undefined);
