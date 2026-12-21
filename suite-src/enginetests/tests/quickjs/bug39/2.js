/*---
description: qjs bug39/2.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
/*---
flags: [qjs:track-promise-rejections]
---*/

const error = await Promise.resolve().then(() => Promise.reject('reject')).catch(e => e)
print('Got this error:', error)

;__ce.end(undefined, $DONE);
