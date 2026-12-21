/*---
description: lumen tests::regexp_repeated_literal_substitutions_observe_program_and_statics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let r = /(\d+)/g, s = "é12🚀", out = [];
        for (let replacement of ["x", "x", "", "", "中", "中"]) {
            r.lastIndex = 9;
            /(z)/.exec("z");
            out.push(s.replace(r, replacement), RegExp.$1, r.lastIndex);
        }
        r.compile("(\\d)", "g");
        out.push(s.replace(r, "中"), RegExp.$1, s.replace(r, "中"));
        checkEval(out.join("|"), "éx\ud83d\ude80|12|0|éx\ud83d\ude80|12|0|é\ud83d\ude80|12|0|é\ud83d\ude80|12|0|é中\ud83d\ude80|12|0|é中\ud83d\ude80|12|0|é中中\ud83d\ude80|2|é中中\ud83d\ude80");
        

;__ce.end(undefined);
