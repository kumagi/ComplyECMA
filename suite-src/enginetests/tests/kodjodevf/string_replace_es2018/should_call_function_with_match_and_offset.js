/*---
description: js_interpreter string_replace_es2018::should_call_function_with_match_and_offset
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /\d+/;
        let capturedOffset;
        let capturedString;
        const result = 'abc123def'.replace(regex, function(match, offset, string) {
          capturedOffset = offset;
          capturedString = string;
          return '[' + match + ']';
        });
        checkEval(result + '|' + capturedOffset + '|' + capturedString, "abc[123]def|3|abc123def");
      

;__ce.end(undefined);
