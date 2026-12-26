/*---
description: otto object::TestObject_toLocaleString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            ({}).toLocaleString();
;

            object = {
                toString: function() {
                    return "Nothing happens.";
                }
            };
            checkEval(object.toLocaleString(), "Nothing happens.");
        

;__ce.end(undefined);
