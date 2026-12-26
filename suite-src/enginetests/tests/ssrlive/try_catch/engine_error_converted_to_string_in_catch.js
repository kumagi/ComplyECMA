/*---
description: ssrlive/javascript try_catch::engine_error_converted_to_string_in_catch
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try { let a = 1; a(); } catch (e) { String(e) }"), "TypeError: a is not a function");

;__ce.end(undefined);
