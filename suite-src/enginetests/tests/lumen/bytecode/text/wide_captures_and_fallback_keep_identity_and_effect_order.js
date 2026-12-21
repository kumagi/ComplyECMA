/*---
description: lumen bytecode::text::tests::wide_captures_and_fallback_keep_identity_and_effect_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function query(s, suffix) {
            var re = /:(.*)/g, m = re.exec(s);
            if (!m) return null;
            if (m[1] === suffix) return re.lastIndex;
            return m[1] + suffix;
        }
        query(":abc", "abc"); checkEval(query(":abc", "!"), "abc!");
        

;__ce.end(undefined);
