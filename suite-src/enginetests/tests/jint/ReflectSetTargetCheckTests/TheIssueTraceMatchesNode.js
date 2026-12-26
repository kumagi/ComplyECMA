/*---
description: jint ReflectSetTargetCheckTests::TheIssueTraceMatchesNode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var key = { toString() { log.push("ToPropertyKey"); return "x"; } };
["set", "get", "has", "deleteProperty", "getOwnPropertyDescriptor", "defineProperty"].forEach(function (m) {
  try { Reflect[m](1, key, m === "defineProperty" ? {} : 1); log.push(m + ": no error"); } catch (e) { log.push(m + ": " + e.name); }
});
checkEval(log.join("\n"), "set: TypeError\nget: TypeError\nhas: TypeError\ndeleteProperty: TypeError\ngetOwnPropertyDescriptor: TypeError\ndefineProperty: TypeError");

;__ce.end(undefined);
