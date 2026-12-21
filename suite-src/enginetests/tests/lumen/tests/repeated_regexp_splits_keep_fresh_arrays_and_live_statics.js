/*---
description: lumen tests::repeated_regexp_splits_keep_fresh_arrays_and_live_statics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let sep = /[,;]+/g, source = "é,,猫;🙂";
        sep.lastIndex = 4;
        let results = [];
        for (let k = 0; k < 4; k++) {
            /(x)/.exec("x");
            let a = source.split(sep);
            results.push([a.join("-"), RegExp.lastMatch, RegExp.rightContext, RegExp.$1].join(":"));
            a[0] = "changed";
            a.length = 1;
        }
        results.push(sep.lastIndex, source.split(sep, 1).join(""), "x;y".split(sep).join(""));
        Object.defineProperty(sep, "flags", {get() { results.push("getter"); return "g"; }});
        results.push(source.split(sep).length);
        results.join("|")
;

        let empty = /(?:)/u, miss = /!/;
        for (let n = 0; n < 4; n++) "🙂z".split(empty);
        let result = [RegExp.leftContext, RegExp.rightContext];
        for (let n = 0; n < 4; n++) {
            /(q)/.exec("q");
            "abc".split(miss);
        }
        result.push(RegExp.$1);
        checkEval(result.join("|"), "\ud83d\ude42|z|q");
        

;__ce.end(undefined);
