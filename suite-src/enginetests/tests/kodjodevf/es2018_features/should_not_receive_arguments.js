/*---
description: js_interpreter es2018_features::should_not_receive_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let receivedArg;
          Promise.resolve(42)
            .finally((arg) => { receivedArg = arg; });
          checkEval(receivedArg === undefined, "true");
        

;__ce.end(undefined);
