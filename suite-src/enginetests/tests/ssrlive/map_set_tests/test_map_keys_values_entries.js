/*---
description: ssrlive/javascript map_set_tests::test_map_keys_values_entries
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let map = new Map();
        map.set("a", 1);
        map.set("b", 2);
        let k = []; for (let x of map.keys()) k.push(x);
        let v = []; for (let x of map.values()) v.push(x);
        let e = []; for (let x of map.entries()) e.push(x);
        checkEval(JSON.stringify([k.length, v.length, e.length]), "[2,2,2]");
    

;__ce.end(undefined);
