/*---
description: jint NumericLiteralPrecisionTests::AWideLegacyOctalLiteralIsStillOctal
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(017777777777777777777777 === 0o17777777777777777777777)
&& (017777777777777777777777 === Number('147573952589676412927'))
&& (01777777777777777777777777 === Number('9444732965739290427391'))
;
checkEval((017777777777777777777777).toString(), "147573952589676410000");

;__ce.end(undefined);
