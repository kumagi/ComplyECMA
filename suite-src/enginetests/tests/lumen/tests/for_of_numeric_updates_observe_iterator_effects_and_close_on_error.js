/*---
description: lumen tests::for_of_numeric_updates_observe_iterator_effects_and_close_on_error
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n            let sum=0, closed=0;\n            function* rows() {\n                try {\n                    yield {x:1};\n                    sum *= 10;\n                    yield {x:2};\n                    yield null;\n                } finally { closed++; }\n            }\n            try { for (const row of rows()) sum += row.x; }\n            catch (e) { [sum, closed, e.name].join(','); }\n        "), "12,1,TypeError");

;__ce.end(undefined);
