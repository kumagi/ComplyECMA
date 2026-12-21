/*---
description: lumen bytecode::jit_string_add_tests::append_preserves_unicode_and_optional_captures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var audit = "", saved;
            function record(re, input) {
                var pair = re.exec(input);
                if (!pair) return;
                if (!saved) saved = pair;
                audit += pair[1].concat("/", pair[2], ";");
            }
            var rules = [/^(\w+):(\d+)$/, /^(.)(.*)$/u, /^(x)(y)?$/];
            for (var i = 0; i < 100; i++) {
                record(rules[0], "id:" + i);
                record(rules[1], "😄é");
                record(rules[2], "x");
                record(rules[0], "invalid");
            }
            if (saved.input !== "id:0" || saved[1] !== "id" || saved[2] !== "0") throw "captures";
            if (!audit.endsWith("id/99;😄/é;x/undefined;")) throw "audit";
            checkEval("ok", "ok");
        

;__ce.end(undefined);
