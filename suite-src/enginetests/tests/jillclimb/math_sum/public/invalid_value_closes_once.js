/*---
description: jillclimb math_sum::public::invalid_value_closes_once
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let count = 0,\n  closed = 0,\n  bad = {\n    valueOf: function() {\n      throw 7;\n    },\n  };\nlet iter = {\n  next: function() {\n    return { value: ++count === 1 ? NaN : bad };\n  },\n  return: function() {\n    closed += this === iter ? 1 : 10;\n    throw 9;\n  },\n};\niter[Symbol.iterator] = function() {\n  return this;\n};\ntry {\n  Math.sumPrecise(iter);\n  false;\n} catch (e) {\n  count === 2 && closed === 1 && e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
