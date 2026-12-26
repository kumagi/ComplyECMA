/*---
description: jint StringTests::ShouldCompareWithLocale
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'王五'.localeCompare('张三')
;
checkEval('王五'.localeCompare('张三', 'zh-CN'), "-1");

;__ce.end(undefined);
