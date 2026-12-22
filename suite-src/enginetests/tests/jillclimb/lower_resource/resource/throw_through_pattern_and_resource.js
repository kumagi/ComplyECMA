/*---
description: jillclimb lower_resource::resource::throw_through_pattern_and_resource
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let order = 0, a = {}, b = {};\nconst it = {\n  [Symbol.iterator]() {\n    return this;\n  },\n  next() {\n    return {};\n  },\n  return() {\n    order = 1;\n    throw 8;\n  },\n};\nfunction* f() {\n  using x = {\n    [Symbol.dispose]() {\n      order = order * 10 + 2;\n      throw b;\n    },\n  };\n  let [y = yield 4] = it;\n}\nconst g = f();\ng.next();\ntry {\n  g.throw(a);\n} catch (e) {\n  e.error === b && e.suppressed === a && g.next().done ? order : 0;\n}\n"), "12");

;__ce.end(undefined);
