/*---
description: otto string::TestString_split
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc".split("", 1)
;
checkEval("abc".split("", 2), "a,b");
checkEval("abc".split("", 3), "a,b,c");
checkEval("abc".split("", 4), "a,b,c");
checkEval("abc".split("", 11), "a,b,c");
checkEval("abc".split("", 0), "");
checkEval("abc".split(""), "a,b,c");
checkEval("abc".split(undefined), "abc");
checkEval("__1__3_1__2__".split("_"), ",,1,,3,1,,2,,");
checkEval("__1__3_1__2__".split(/_/), ",,1,,3,1,,2,,");
checkEval("ab".split(/a*/), ",b");
checkEval(_ = "A<B>bold</B>and<CODE>coded</CODE>".split(/<(\/)?([^<>]+)>/), "A,,B,bold,/,B,and,,CODE,coded,/,CODE,");
checkEval(_.length, "13");
checkEval(_[1] === undefined, "true");
checkEval(_[12] === "", "true");

            var abc = new String("one-1 two-2 three-3");
            var def = abc.split(new RegExp);

            checkEval([ def.constructor === Array, abc.length, def.length, def.join('') ], "true,19,19,one-1 two-2 three-3");
        

;__ce.end(undefined);
