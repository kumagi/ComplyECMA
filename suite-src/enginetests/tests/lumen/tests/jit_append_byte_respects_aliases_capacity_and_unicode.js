/*---
description: lumen tests::jit_append_byte_respects_aliases_capacity_and_unicode
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function build(input, start) {
                var text = start, saved = [];
                for (var j = 0; j < input.length; j++) {
                    if (j % 9 === 0) saved.push(text);
                    text += input[j];
                }
                return [text, saved];
            }
            var letters = ["a", "b", "c", "0", "\u0000", "x", "ü", "\ud83d", "\ude00", "Ω"];
            var seq = [], expected = "", history = [];
            for (var j = 0; j < 350; j++) {
                if (j % 9 === 0) history.push(expected);
                seq.push(letters[j % letters.length]);
                expected = seq.join("");
            }
            var result = build(seq, "");
            if (expected !== result[0] || history.join("|") !== result[1].join("|")) throw "append";
            if (build(["a", "b", {toString(){ return "c"; }}], "δ")[0] !== "δabc") throw "coerce";
            checkEval("ok", "ok");
            

;__ce.end(undefined);
