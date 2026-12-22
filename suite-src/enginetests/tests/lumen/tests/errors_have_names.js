/*---
description: lumen tests::errors_have_names
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try { null.x } catch (e) { e.name }
;
checkEval(evalText("try { throw new TypeError('m') } catch (e) { e.message }"), "m");

;__ce.end(undefined);
