/*---
description: qjs bug39/1.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict, async]
---*/
/*---
flags: [qjs:track-promise-rejections]
---*/

Promise.reject().catch(() => print('oops'))
Promise.resolve().then(() => print('ok'))

;__ce.end(undefined, $DONE);
