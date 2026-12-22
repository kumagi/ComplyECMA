/*---
description: jillclimb array_search::live_lookup_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let arg = {\n    valueOf() {\n      throw 2;\n    },\n  },\n  x = true;\nx = x && ![].includes(7, arg) && [].indexOf(7, arg) === -1\n  && [].lastIndexOf(7, arg) === -1;\ntry {\n  [].at(arg);\n  false;\n} catch (e) {\n  x && e === 2;\n}\n"), "true");

;__ce.end(undefined);
