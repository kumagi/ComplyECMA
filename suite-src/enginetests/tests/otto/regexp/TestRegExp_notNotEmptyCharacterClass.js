/*---
description: otto regexp::TestRegExp_notNotEmptyCharacterClass
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = /[\s\S]a/m.exec("a\naba");
            checkEval([ abc.length, abc.input, abc ], "1,a\naba,\na");
        

;__ce.end(undefined);
