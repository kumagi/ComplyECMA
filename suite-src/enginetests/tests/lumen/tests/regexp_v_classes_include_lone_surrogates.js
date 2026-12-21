/*---
description: lumen tests::regexp_v_classes_include_lone_surrogates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let s = "\ud800X\udfff😀";
        checkEval([s.replace(/[^\x00-\x7f]/gv, "!"),
         s.replace(/[\uD800-\uDFFF]/gv, "!"),
         s.replace(/[\q{\uD800X|\uDFFF}]/gv, "!"),
         /[\q{\uD800X}]/v.test("\ufffdX"),
         /[\p{Any}--[\uDC00-\uDFFF]]/v.test("\ud800")].join("|"), "!X!!|!X!\ud83d\ude00|!!\ud83d\ude00|false|true");
        

;__ce.end(undefined);
