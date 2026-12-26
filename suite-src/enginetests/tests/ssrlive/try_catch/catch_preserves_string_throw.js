/*---
description: ssrlive/javascript try_catch::catch_preserves_string_throw
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try { throw 'boom'; } catch (e) { e }"), "boom");

;__ce.end(undefined);
