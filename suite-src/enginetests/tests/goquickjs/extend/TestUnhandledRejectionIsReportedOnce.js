/*---
description: go-quickjs TestUnhandledRejectionIsReportedOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
globalThis.p = Promise.reject(new Error("late"))
;
checkAsync(function () {
return p.catch(() => {});
}, "[object Promise]");

;__ce.end(undefined, $DONE);
