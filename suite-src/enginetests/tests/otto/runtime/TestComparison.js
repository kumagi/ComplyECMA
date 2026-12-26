/*---
description: otto runtime::TestComparison
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            undefined = 1; undefined;
;
checkEval(undefined == undefined, "true");
checkEval(undefined != undefined, "false");
checkEval(null == null, "true");
checkEval(null != null, "false");
checkEval(0 == 1, "false");
checkEval(1 == 1, "true");
checkEval('Hello, World.' == 'Goodbye, World.', "false");
checkEval('Hello, World.' == true, "false");
checkEval('Hello, World.' == false, "false");
checkEval('Hello, World.' == 1, "false");
checkEval(1 == 'Hello, World.', "false");
checkEval(0+Object, "0function Object() { [native code] }");

;__ce.end(undefined);
