/*---
description: lumen tests::regexp_v_case_folding_precedes_set_operations_and_tracks_modifiers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval([/[^\p{ASCII}]/iv.test("K"), /\P{ASCII}/iv.test("ſ"),
         /[\p{Lu}&&a]/iv.test("a"), /[\p{Any}--\q{k}]/iv.test("K"),
         /^[\q{AB}&&\q{ab}]$/iv.test("Ab"), /[\W]/iv.test("ſ"),
         /(?i:[^a])[^a]/v.test("AA"), /(?i:[^a])[^a]/v.test("bA"),
         /(?-i:[^a])[^a]/iv.test("AA"), /(?-i:[^a])[^a]/iv.test("Ab"),
         /\P{ASCII}/iu.test("ſ")].join("|"), "false|false|true|false|true|false|false|true|false|true|true");
        

;__ce.end(undefined);
