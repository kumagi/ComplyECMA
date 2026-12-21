/*---
description: lumen bytecode::text::tests::retained_matches_survive_misses_and_short_concatenations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function query(text, suffix) {
                var re=/(a)|(b)/g;
                var first=re.exec(text), second=re.exec(text);
                if (!first || !second || re.exec(text)) return "other";
                if (first[2] !== undefined || second[1] !== undefined) return "wrong";
                return first[1]+suffix+second[2]+suffix+first.index+":"+second.index;
            }
            query("ab", ""); checkEval(query("ab", "xx"), "axxbxx0:1");
        

;__ce.end(undefined);
