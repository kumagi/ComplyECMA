/*---
description: jillclimb array_search::observable_absence_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let p = new Proxy([5], {\n    has() {\n      throw 4;\n    },\n  }),\n  a = Array.prototype;\ntry {\n  a.indexOf.call(p, 5, Symbol());\n  false;\n} catch (e) {\n  e instanceof TypeError && a.at.call(p, -1.5) === 5;\n}\n"), "true");

;__ce.end(undefined);
