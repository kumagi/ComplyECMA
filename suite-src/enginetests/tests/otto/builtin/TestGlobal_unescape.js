/*---
description: otto builtin::TestGlobal_unescape
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([
                unescape("abc"),          // "abc"
                unescape("=%3D"),         // "=="
                unescape("abc%3D%25+32"), // "abc=%+32"
                unescape("%u4E16%u754C"), // "世界"
            ], "abc,==,abc=%+32,世界");
        

;__ce.end(undefined);
