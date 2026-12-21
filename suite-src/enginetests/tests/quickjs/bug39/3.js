/*---
description: qjs bug39/3.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
/*---
flags: [qjs:track-promise-rejections]
---*/

const promise = Promise.reject('reject')
const error = await Promise.resolve().then(() => promise).catch(e => e)
print('Got this error:', error)

;__ce.end(undefined, $DONE);
