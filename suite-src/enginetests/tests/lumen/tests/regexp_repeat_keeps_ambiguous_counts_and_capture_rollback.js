/*---
description: lumen tests::regexp_repeat_keeps_ambiguous_counts_and_capture_rollback
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval([
            /([a-z]+)x/.exec("abxx")[1],
            /([a-z]+)X/i.exec("abcX")[1],
            /([a-z]+?)b/.exec("aabb")[1],
            /([a-z]+)!(\d{2})/.exec("oops?ok!23").slice(1).join(""),
            /(?<=a([a-z]+))!/.exec("abc!")[1],
            /(?:(a+)b|(a+)c)/.exec("aaac").slice(1).join(","),
            /^([α-ωa-z]+)\d+/u.exec("zλx3")[1],
            /^([a-z]{2})\1/.exec("abab")[1]
        ].join("|"), "abx|abc|aa|ok23|bc|,aaa|zλx|ab");
        

;__ce.end(undefined);
