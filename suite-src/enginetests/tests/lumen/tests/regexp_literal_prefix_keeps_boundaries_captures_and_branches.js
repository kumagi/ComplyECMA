/*---
description: lumen tests::regexp_literal_prefix_keeps_boundaries_captures_and_branches
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let rx = /\b(fun)(ction)\s+(\w+)/gu;
        let s = '😀funny afunction bad function good function two fu';
        let a = rx.exec(s), b = rx.exec(s);
        checkEval([a.index, a[1], a[3], b[3], rx.exec(s), /foo|far/.exec('far')[0],
         /foo(?i:bar)/.exec('foofOOfooBAR')[0], /foo(d)?/.exec('food')[1]].join('|'), "22|fun|good|two||far|fooBAR|d");
        

;__ce.end(undefined);
