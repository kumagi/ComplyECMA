/*---
description: otto builtin::TestGlobal_escape
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([
                escape("abc"),          // "abc"
                escape("="),            // "%3D"
                escape("abc=%+32"),     // "abc%3D%25+32"
                escape("\u4e16\u754c"), // "%u4E16%u754C"
            ], "abc,%3D,abc%3D%25+32,%u4E16%u754C");
        

;__ce.end(undefined);
