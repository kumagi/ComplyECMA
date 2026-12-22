/*---
description: jillclimb lower_resource::resource::suppressed_throws_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let r = {};\nr[Symbol.dispose] = () => missing;\ntry {\n  loop: {\n    using x = r;\n    break loop;\n  }\n} catch (e) {\n  e.name === \"ReferenceError\" ? 3 : 0;\n}\n"), "3");

;__ce.end(undefined);
