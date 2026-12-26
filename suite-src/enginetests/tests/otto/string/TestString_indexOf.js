/*---
description: otto string::TestString_indexOf
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"".indexOf("")
;
checkEval("".indexOf("", 11), "0");
checkEval("abc".indexOf(""), "0");
checkEval("abc".indexOf("", 11), "3");
checkEval("abc".indexOf("a"), "0");
checkEval("abc".indexOf("bc"), "1");
checkEval("abc".indexOf("bc", 11), "-1");
checkEval("uñiçode".indexOf("ñ"), "1");
checkEval("uñiçode".indexOf("ñ", 11), "-1");
checkEval("uññiçode".indexOf("ç"), "4");
checkEval("uññiçode".indexOf("ç", 11), "-1");
checkEval("$$abcdabcd".indexOf("ab", function(){return -Infinity;}()), "2");
checkEval("$$abcdabcd".indexOf("ab", function(){return NaN;}()), "2");
checkEval("ééa".indexOf("a", 1), "2");
checkEval("ééa".indexOf("é", 1), "1");
checkEval("ééa".indexOf("", 3), "3");
checkEval("ééa".indexOf("", 5), "3");
checkEval("\ud83d\ude00a".indexOf("a", 1), "2");
checkEval("abc".indexOf("", 1e19), "3");
checkEval("abc".indexOf("c", -1e19), "2");

            var abc = {toString:function(){return "\u0041B";}}
            var def = {valueOf:function(){return true;}}
            var ghi = "ABB\u0041BABAB";
            var jkl;
            with(ghi) {
                jkl = indexOf(abc, def);
            }
            checkEval(jkl, "3");
        

;__ce.end(undefined);
