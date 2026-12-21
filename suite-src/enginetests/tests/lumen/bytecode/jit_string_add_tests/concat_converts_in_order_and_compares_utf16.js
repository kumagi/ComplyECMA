/*---
description: lumen bytecode::jit_string_add_tests::concat_converts_in_order_and_compares_utf16
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function combine(x, y) { return x.concat(y, -0, -2147483648, 2.5); }
            for (let i = 0; i < 100; i++) {
                let original = "abc" + i;
                if (combine(original, i) !== original + i + "0-21474836482.5") throw i;
                if (original !== "abc" + i) throw "alias";
            }
            let order = "";
            let a = { toString() { order += "a"; return "a"; } };
            let b = { toString() { order += "b"; throw 42; } };
            try { String.prototype.concat.call(a, b, a); } catch (e) { if (e !== 42) throw e; }
            if (order !== "ab") throw order;
            let face = "".concat("\ud83d", "\ude00");
            if (face !== "😀" || !(face < "\ue000") || !("az" < "b")) throw "order";
            checkEval("ok", "ok");
        

;__ce.end(undefined);
