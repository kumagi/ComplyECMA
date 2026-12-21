/*---
description: lumen tests::jit_character_comparisons_fall_back_for_unicode_aliases_and_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function compare(a, b) {
            return (a < b) + 2 * (a <= b) + 4 * (a > b) + 8 * (a >= b);
        }
        var alphabet = "Ω\u0000Az7.😄\ud800\ue000";
        for (var j = 0; j < 1000; j++) {
            var x = alphabet.charAt(j % alphabet.length);
            var y = alphabet.charAt((j * 3 + 1) % alphabet.length);
            if (compare(x, y) !== compare(x.charCodeAt(0), y.charCodeAt(0))) throw "unit";
        }
        if (compare("a", "a") !== 10 || compare("abc", "ab") !== 12) throw "length";
        if (compare("", "b") !== 3 || compare("a", 1) !== 0) throw "mixed";
        var reads = 0, obj = { valueOf() { reads++; return "z"; } };
        if (compare("a", obj) !== 3 || reads !== 4) throw "coercion";
        checkEval("ok", "ok");
    

;__ce.end(undefined);
