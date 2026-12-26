/*---
description: ssrlive/javascript nested_single_statement_bodies::test_try_return_finally_override_and_side_effects
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var global_out = [];
        function r1() { try { return 'TRY'; } finally { return 'FIN'; } }
        function r2() { try { return 'TRY'; } finally { global_out.push('SIDE'); } }
        checkEval([r1(), r2(), global_out.join(',')].join('|'), "FIN|TRY|SIDE");
    

;__ce.end(undefined);
