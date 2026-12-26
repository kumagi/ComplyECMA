/*---
description: otto otto::TestError_URIError
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new URIError() instanceof URIError
;

            var abc
            try {
                decodeURI("http://example.com/ _^#%")
            }
            catch (def) {
                abc = def instanceof URIError
            }
            checkEval(abc, "true");
        

;__ce.end(undefined);
