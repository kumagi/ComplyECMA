/*---
description: ssrlive/javascript object_literals::test_object_to_string_with_super_4
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const proto = {
                toString() {
                    return 'proto';
                }
            };

            const obj = {
                toString() {
                    return 'obj -> ' + super.toString();
                }
            };

            Reflect.setPrototypeOf(obj, proto);

            checkEval(obj.toString(), "obj -> proto");
        

;__ce.end(undefined);
