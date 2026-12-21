/*---
description: lumen tests::regexp_repeated_initial_captures_keep_arrays_fresh_and_offsets_distinct
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function reuse(s, re) {
                var seen = re.test(s);
                var a = re.exec(s);
                if (seen !== !!a) throw Error("wrong success");
                if (!seen) return "";
                var key = a.join("/");
                a[1] = "changed";
                if (a.groups) a.groups.head = "changed";
                var b = re.exec(s);
                if (a === b || b.join("/") !== key || (b.groups && b.groups.head !== b[1]))
                    throw Error("not fresh");
                return key;
            }
            var first = /(?<head>.)(a)(b)(c)(d)(e)?/u, second = /(.)(a)(b)(c)(d)/;
            for (var i=0; i<100; i++) {
                var s = "😀abcd";
                if (reuse(s,first) !== "😀abcd/😀/a/b/c/d/" || RegExp.$1 !== "😀") throw Error("unicode");
                if (reuse(s,second) !== "\ude00abcd/\ude00/a/b/c/d") throw Error("units");
                if (reuse(s,/(foo)/u) || reuse(s,first) === "") throw Error("program");
                var r = /(a)(b)(c)(d)/g;
                if (!r.exec(s) || r.lastIndex !== 6 || r.exec(s) !== null || r.lastIndex !== 0) throw Error("start");
            }
            checkEval("ok", "ok");
            

;__ce.end(undefined);
