/*---
description: lumen tests::regexp_optional_literal_branches_preserve_backtracking
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let out = [
            /^([^:;]+)(?::[^;]*)?;(.+)$/.exec("α:😀;z"),
            /^([^:;]+)(?::[^;]*)?;(.+)$/.exec("β;z"),
            /^(a+)(?:ab)?c$/.exec("aaabc"),
            /^(a+)(?:x)?a$/.exec("aaa"),
            /^(?:aX|Ay)$/i.test("ay"),
            /^(?:aX|ay)$/.test("ay"),
            /^(?:(a?)|b){0,3}c$/.exec("abc"),
            /^(?:xy){0,3}?xz$/.test("xyxyxz"),
            /(?<=(?:ab|cd))x/.test("cdx"),
            /^(?:🚀a|🌍b)$/u.test("🌍b")
        ];
        checkEval(out.join("|"), "α:\ud83d\ude00;z,α,z|β;z,β,z|aaabc,aa|aaa,aa|true|true|abc,|true|true|true");
        

;__ce.end(undefined);
