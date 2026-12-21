/*---
description: lumen tests::regexp_test_rechecks_exec_and_preserves_last_index_and_captures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let re = /(b)/g;
        let out = [re.test('ab'), re.lastIndex, re.test('ab'), re.lastIndex, RegExp.$1];
        let input = { toString() { re.exec = () => null; return 'b'; } };
        out.push(re.test(input));
        let sticky = /x/y;
        sticky.lastIndex = { valueOf() { out.push('index'); return 1; } };
        out.push(sticky.test('ax'), sticky.lastIndex);
        let frozen = Object.freeze(/a/g);
        try { frozen.test('a'); } catch (e) { out.push(e.name); }
        checkEval(out.join('|'), "true|2|false|0|b|false|index|true|2|TypeError");
        

;__ce.end(undefined);
