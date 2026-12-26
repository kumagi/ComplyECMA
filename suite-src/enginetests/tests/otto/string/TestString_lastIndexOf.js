/*---
description: otto string::TestString_lastIndexOf
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"".lastIndexOf("")
;
checkEval("".lastIndexOf("", 11), "0");
checkEval("abc".lastIndexOf(""), "3");
checkEval("abc".lastIndexOf("", 11), "3");
checkEval("abc".lastIndexOf("a"), "0");
checkEval("abc".lastIndexOf("bc"), "1");
checkEval("abc".lastIndexOf("bc", 11), "1");
checkEval("abc".lastIndexOf("bc", 0), "-1");
checkEval("abc".lastIndexOf("abcabcabc", 2), "-1");
checkEval("abc".lastIndexOf("abc", 0), "0");
checkEval("abc".lastIndexOf("abc", 1), "0");
checkEval("abc".lastIndexOf("abc", 2), "0");
checkEval("abc".lastIndexOf("abc", 3), "0");
checkEval("uñiçodeñ".lastIndexOf("ñ"), "7");
checkEval("uñiçode".lastIndexOf("ñ"), "1");
checkEval("uñiçodeñ".lastIndexOf("ç"), "3");
checkEval("uñiçodeñ".lastIndexOf("aç"), "-1");
checkEval("ééa".lastIndexOf("a", 2), "2");
checkEval("ééaéa".lastIndexOf("a", 3), "2");
checkEval("\ud83d\ude00a\ud83d\ude00a".lastIndexOf("a", 3), "2");
checkEval("abcabc".lastIndexOf("c", NaN), "5");
checkEval("abcabc".lastIndexOf("c", "x"), "5");
checkEval("abcabc".lastIndexOf("a", -Infinity), "0");
checkEval("abcabc".lastIndexOf("c", -Infinity), "-1");
checkEval("abcdef".lastIndexOf("c", 1e19), "2");
checkEval("abcdef".lastIndexOf("c", 9.3e18), "2");
checkEval("abcdef".lastIndexOf("c", -1e19), "-1");

            var calls = 0;
            var pos = {valueOf: function() { calls++; return calls === 1 ? 2 : 0; }};
            checkEval([ "ababa".lastIndexOf("a", pos), calls ], "2,1");
        

            var text = new Array(2001).join("é");
            checkEval([
                (text + "x").indexOf(text.slice(1) + "x", 1),
                (text + "x").indexOf(text + "y", 1),
                ("x" + text).lastIndexOf("x" + text.slice(1), 5000),
                ("x" + text).lastIndexOf("y" + text, 5000),
                (text + "ab").lastIndexOf("éa", 3000),
            ], "1,-1,0,-1,1999");
        

            abc = new Object(true);
            abc.lastIndexOf = String.prototype.lastIndexOf;
            checkEval(abc.lastIndexOf(true, false), "0");
        

;__ce.end(undefined);
