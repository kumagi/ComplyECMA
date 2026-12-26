/*---
description: jint FastCallLaneTests::ZeroArgumentDateGettersAgreeWithTheirFramedForm
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const d = new Date(Date.UTC(2021, 4, 17, 8, 30, 15));
function viaSite(x) { return x.getUTCFullYear(); }
viaSite(d); viaSite(d);
const direct = Date.prototype.getUTCFullYear.call(d);
checkEval(viaSite(d) === direct && direct === 2021, "true");

;__ce.end(undefined);
