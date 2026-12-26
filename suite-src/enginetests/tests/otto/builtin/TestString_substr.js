/*---
description: otto builtin::TestString_substr
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            [
                "uñiçode".substr(0,1), // "u"
                "uñiçode".substr(0,2), // "uñ"
                "uñiçode".substr(0,3), // "uñi"
                "uñiçode".substr(0,4), // "uñiç"
                "uñiçode".substr(0,9), // "uñiçode"
            ];
;

            checkEval([
                "abc".substr(0,1), // "a"
                "abc".substr(0,2), // "ab"
                "abc".substr(0,3), // "abc"
                "abc".substr(0,4), // "abc"
                "abc".substr(0,9), // "abc"
            ], "a,ab,abc,abc,abc");
        

            checkEval([
                "abc".substr(1,1), // "b"
                "abc".substr(1,2), // "bc"
                "abc".substr(1,3), // "bc"
                "abc".substr(1,4), // "bc"
                "abc".substr(1,9), // "bc"
            ], "b,bc,bc,bc,bc");
        

            checkEval([
                "abc".substr(2,1), // "c"
                "abc".substr(2,2), // "c"
                "abc".substr(2,3), // "c"
                "abc".substr(2,4), // "c"
                "abc".substr(2,9), // "c"
            ], "c,c,c,c,c");
        

            checkEval([
                "abcdef".substr(2,1e19),
                "abcdef".substr(-2,1e19),
                "abcdef".substr(1,9.3e18),
            ], "cdef,ef,bcdef");
        

            checkEval([
                "abc".substr(3,1), // ""
                "abc".substr(3,2), // ""
                "abc".substr(3,3), // ""
                "abc".substr(3,4), // ""
                "abc".substr(3,9), // ""
            ], ",,,,");
        

            checkEval([
                "abc".substr(0), // "abc"
                "abc".substr(1), // "bc"
                "abc".substr(2), // "c"
                "abc".substr(3), // ""
                "abc".substr(9), // ""
            ], "abc,bc,c,,");
        

            checkEval([
                "abc".substr(-9), // "abc"
                "abc".substr(-3), // "abc"
                "abc".substr(-2), // "bc"
                "abc".substr(-1), // "c"
            ], "abc,abc,bc,c");
        

            checkEval([
                "abc".substr(-9, 1), // "a"
                "abc".substr(-3, 1), // "a"
                "abc".substr(-2, 1), // "b"
                "abc".substr(-1, 1), // "c"
                "abc".substr(-1, 2), // "c"
            ], "a,a,b,c,c");
        
checkEval("abcd".substr(3, 5), "d");

;__ce.end(undefined);
