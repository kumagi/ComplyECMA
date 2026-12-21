/*---
description: lumen tests::regexp_ascii_case_insensitive_literals_and_wide_fallback_agree
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let r = /cat/ig;
        let a = r.exec('cCaTcat'), b = r.exec('cCaTcat');
        let sticky = /Ab/iy;
        sticky.lastIndex = 1;
        checkEval([a.index, a[0], b.index, r.lastIndex, sticky.exec('xaB')[0],
         /^abc$/i.test('ABC'), /xy$/i.exec('nXY')[0], /k/iu.test('K'),
         /k/i.test('K'), /\x23a/i.test('#A')].join('|'), "1|CaT|4|7|aB|true|XY|true|false|true");
        

;__ce.end(undefined);
