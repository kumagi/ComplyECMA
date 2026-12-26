/*---
description: jint OwnPropertyProbeTests::StringInstanceEnumerationIsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(Object.keys(new String('abc')))
;
checkEval(JSON.stringify(Object.assign({}, new String('ab'))), "{\"0\":\"a\",\"1\":\"b\"}");
checkEval(JSON.stringify({ ...new String('ab') }), "{\"0\":\"a\",\"1\":\"b\"}");
checkEval(new String('abc').hasOwnProperty('2'), "true");
checkEval(new String('abc').hasOwnProperty('3'), "false");
checkEval(new String('abc').hasOwnProperty('length'), "true");
checkEval(new String('abc').propertyIsEnumerable('length'), "false");
checkEval(new String('abc').propertyIsEnumerable('0'), "true");
checkEval('0' in new String('abc'), "true");
checkEval('Infinity' in new String('abc'), "false");

;__ce.end(undefined);
