/*---
description: jillclimb math_sum::public::failed_step_does_not_close
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let count = 0, mark = {}, closed = false;\nlet iter = {\n  next: function() {\n    return {\n      get value() {\n        if (++count === 2) throw mark;\n        return Infinity;\n      },\n    };\n  },\n  get return() {\n    closed = true;\n    throw 7;\n  },\n};\niter[Symbol.iterator] = function() {\n  return this;\n};\ntry {\n  Math.sumPrecise(iter);\n  false;\n} catch (e) {\n  e === mark && count === 2 && !closed;\n}\n"), "true");

;__ce.end(undefined);
