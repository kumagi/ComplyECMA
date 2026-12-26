/*---
description: jint IntlConstructorArgumentOrderTests::ALocaleTagErrorWinsOverAnOptionsError
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("var tag = { toString() { throw new RangeError(\"tag\"); } };\nvar options = new Proxy({}, { get() { throw new TypeError(\"options\"); } });\ntry { new Intl.Locale(tag, options); \"no error\"; } catch (e) { e.name + \": \" + e.message; }"), "RangeError: tag");

;__ce.end(undefined);
