/*---
description: lumen tests::regexp_literal_replacements_keep_indices_captures_and_empty_matches
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let r = /(?<letter>[a-z])(\d)?/gd;
        let text = "a1/b/".replace(r, "!");
        let out = [text, r.lastIndex, RegExp.$1, RegExp.$2, RegExp.rightContext];
        let sticky = /b/y;
        sticky.lastIndex = 1;
        out.push("abc".replace(sticky, "B"), sticky.lastIndex,
                 "abc".replace(sticky, "B"), sticky.lastIndex);
        out.push("😀".replace(/(?:)/gu, "_"), "😀".replace(/(?:)/g, "_").length,
                 "\ud83dx\ude00".replace(/x/, ""));
        checkEval(out.join("|"), "!/!/|0|b||/|aBc|2|abc|0|_\ud83d\ude00_|5|\ud83d\ude00");
        

;__ce.end(undefined);
