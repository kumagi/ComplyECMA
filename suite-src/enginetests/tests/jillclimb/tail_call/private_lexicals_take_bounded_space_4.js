/*---
description: jillclimb tail_call::private_lexicals_take_bounded_space_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "try {\n  throw n - 1;\n} catch (e) {\n  return f(e);\n}\n");

;__ce.end(undefined);
