/*---
description: jillclimb lower_try::completion::required_try_completions_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0;\nfunction f() {\n  try {\n    throw {\n      get x() {\n        throw 11;\n      },\n    };\n  } catch ({ x }) {\n    return -1;\n  } finally {\n    ++n;\n  }\n}\ntry {\n  f();\n} catch (e) {\n  e + n;\n}\n"), "12");

;__ce.end(undefined);
