/*---
description: go-quickjs TestBuiltinsDoNotForward
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = []; try { Date.prototype.setYear.call({}, { valueOf() { log.push("v"); return 1 } }) } catch (e) { log.push(e.constructor.name) } checkEval(log.join(), "TypeError");

;__ce.end(undefined);
