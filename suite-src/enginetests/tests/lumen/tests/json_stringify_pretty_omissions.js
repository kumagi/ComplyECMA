/*---
description: lumen tests::json_stringify_pretty_omissions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify({
            first: undefined, a: {hidden: undefined}, skip: 1,
            b: [undefined, {}, []], last: function() {}
        }, (k, v) => k === "skip" ? undefined : v, 2), "{\n  \"a\": {},\n  \"b\": [\n    null,\n    {},\n    []\n  ]\n}");

;__ce.end(undefined);
