/*---
description: lumen bytecode::text::tests::guarded_reads_and_match_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var rows=[{body:"🥭x7"}];
            function query() {
                var re=/x(\d)/g, m=re.exec(rows[0].body);
                if(m) return m[1]+"/"+m.index+"/"+re.lastIndex; return "none";
            }
            query(); /other(.)/.exec("other!"); checkEval(query(), "7/2/4");
        

;__ce.end(undefined);
