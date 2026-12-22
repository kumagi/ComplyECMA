/*---
description: jillclimb math_sum::public::nested_sums
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function sum(n) {\n  let i = 0,\n    iter = {\n      next: function() {\n        if (++i === 1) return { value: 1e100 };\n        if (i === 2) return { value: n === 0 ? 1 : sum(n - 1) + 1 };\n        if (i === 3) return { value: -1e100 };\n        return { done: true };\n      },\n    };\n  iter[Symbol.iterator] = function() {\n    return this;\n  };\n  return Math.sumPrecise(iter);\n}\ntry {\n  sum(100);\n} catch (e) {\n  0;\n}\n"), "101");

;__ce.end(undefined);
