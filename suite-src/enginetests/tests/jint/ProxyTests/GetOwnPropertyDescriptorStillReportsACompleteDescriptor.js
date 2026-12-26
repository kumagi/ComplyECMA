/*---
description: jint ProxyTests::GetOwnPropertyDescriptorStillReportsACompleteDescriptor
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.getOwnPropertyNames(Object.getOwnPropertyDescriptor({ foo: 1 }, 'foo')).join(',')
;
checkEval(Object.getOwnPropertyNames(Object.getOwnPropertyDescriptor({ get foo() { return 1; } }, 'foo')).join(','), "get,set,enumerable,configurable");

;__ce.end(undefined);
