/*---
description: lumen tests::json_stringify_proxy_and_wrappers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(new Proxy({a:1}, {}))
;
checkEval(JSON.stringify(new Proxy([1,2], {})), "[1,2]");
checkEval(JSON.stringify({n:Object(5), s:Object('x'), b:Object(true)}), "{\"n\":5,\"s\":\"x\",\"b\":true}");

;__ce.end(undefined);
