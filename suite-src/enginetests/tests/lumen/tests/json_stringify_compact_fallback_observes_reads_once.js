/*---
description: lumen tests::json_stringify_compact_fallback_observes_reads_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let calls = '';
            const child = Object.create({get toJSON() {
                calls += 'g';
                return function(key) { calls += key; obj.last = 5; return 3; };
            }});
            const obj = {first: [1,2], child, get next() { calls += 'n'; return 4; }, last: 0};
            JSON.stringify(obj) + calls
;

            const a = [1,,3];
            Object.setPrototypeOf(a, {1: 'inherited'});
            checkEval(JSON.stringify({a, b: {z: 0, 8: 'eight', 2: 'two'}, raw: JSON.rawJSON('1.20')}), "{\"a\":[1,\"inherited\",3],\"b\":{\"2\":\"two\",\"8\":\"eight\",\"z\":0},\"raw\":1.20}");
        
checkEval((0, eval)("const a = [{}]; a[0].self = a; try { JSON.stringify(a) } catch(e) { e.name }"), "TypeError");

;__ce.end(undefined);
