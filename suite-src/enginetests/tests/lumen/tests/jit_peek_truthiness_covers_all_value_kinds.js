/*---
description: lumen tests::jit_peek_truthiness_covers_all_value_kinds
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function flags(v) {
               return (v ? 100 : 0) + ((v && true) ? 10 : 0) +
                      (((v ?? null) === null) ? 0 : 1);
             }
             var values = [undefined, null, false, true, 0, NaN, 1, '', 'x',
                           Symbol(), {}, 0n, 1n, $262.IsHTMLDDA];
             for (var r = 0; r < 300; r++) {
               for (var i = 0; i < values.length; i++) flags(values[i]);
             }
             checkEval(values.map(flags).join(','), "0,0,1,111,1,1,111,1,111,111,111,1,111,1");

;__ce.end(undefined);
