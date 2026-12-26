/*---
description: ssrlive/javascript import_meta_tests::direct_eval_cannot_access_import_meta
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try { eval('import.meta'); false; } catch (e) { e && e.name === 'SyntaxError'; }"), "true");

;__ce.end(undefined);
