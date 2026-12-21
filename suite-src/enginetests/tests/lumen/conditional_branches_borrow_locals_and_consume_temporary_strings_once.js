/*---
description: lumen conditional_branches_borrow_locals_and_consume_temporary_strings_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function flags(v) {
            let mask = 0;
            if (v) mask += 1;
            if (!v) mask += 2;
            if (v && true) mask += 4;
            if ((v || false) === v) mask += 8;
            return mask;
        }
        function tdz() {
            try { if (!v) return "skipped"; let v; }
            catch (e) { return e.name; }
        }
        let reads = 0;
        function pick(row) {
            if (!row.label) return "missing";
            let s = row.label || "fallback";
            if (s.slice(1)) s += "!";
            return s;
        }
        let out = [tdz()];
        for (let value of [undefined, null, -0, 0, NaN, 1, -Infinity, true, false,
                           0n, 1n << 100n, Symbol(), {}, $262.IsHTMLDDA,
                           "", "a", "\0", "\ud800", "こんにちは"]) {
            out.push(flags(value));
        }
        for (let label of ["", "x", "xy", "ñΩ", "😀"]) {
            let row = {get label() { reads++; return label; }};
            out.push(pick(row), label, reads);
        }
        checkEval(out.join("|"), "ReferenceError|2|2|2|2|2|13|13|13|10|2|13|13|13|2|2|13|13|13|13|missing||1|x|x|3|xy!|xy|5|ñΩ!|ñΩ|7|\ud83d\ude00!|\ud83d\ude00|9");
    

;__ce.end(undefined);
