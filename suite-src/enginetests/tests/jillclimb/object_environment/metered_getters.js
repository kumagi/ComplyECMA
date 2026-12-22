/*---
description: jillclimb object_environment::metered_getters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n=160, target={ y: 1 }, o={x:1,get [Symbol.unscopables](){\n            if (--n) with(o) x;\n            else with(target) y += 2;\n        }};\n        try {with(o) x===1 && n===0 && target.y===3} catch(e){false}"), "true");

;__ce.end(undefined);
