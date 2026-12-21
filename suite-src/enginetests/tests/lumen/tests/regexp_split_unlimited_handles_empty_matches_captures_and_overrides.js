/*---
description: lumen tests::regexp_split_unlimited_handles_empty_matches_captures_and_overrides
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let re = /(,)|(;)/g;
        re.lastIndex = 7;
        let parts = 'a,b;'.split(re);
        let out = [JSON.stringify(parts), parts[2] === undefined, re.lastIndex, RegExp.$2];
        out.push('a😀b'.split(/(?:)/u).join('-'), '😀'.split(/(?:)/).length,
                 'abc'.split(/(?=b)|$/).join('-'), ''.split(/(?:)/).length,
                 ''.split(/,/).length, 'aaa'.split(/a*/).join('-'));
        let reads = 0;
        Object.defineProperty(re, Symbol.match, { get() { reads++; return true; } });
        out.push('a,b'.split(re).join('-'), reads);
        checkEval(out.join('|'), "[\"a\",\",\",null,\"b\",null,\";\",\"\"]|true|7|;|a-\ud83d\ude00-b|2|a-bc|0|1|-|a-,--b|1");
        

;__ce.end(undefined);
