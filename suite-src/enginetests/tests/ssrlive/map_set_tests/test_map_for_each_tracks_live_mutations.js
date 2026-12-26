/*---
description: ssrlive/javascript map_set_tests::test_map_for_each_tracks_live_mutations
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const map = new Map();
        map.set("foo", 0);
        map.set("bar", 1);
        const seen = [];
        let count = 0;
        map.forEach(function(value, key) {
          if (count === 0) {
            map.delete("foo");
            map.set("foo", "baz");
            map.set("baz", 2);
            map.delete("baz");
          }
          seen.push(key + ":" + value);
          count++;
        });
        checkEval(seen.join("|") === "foo:0|bar:1|foo:baz", "true");
    

;__ce.end(undefined);
