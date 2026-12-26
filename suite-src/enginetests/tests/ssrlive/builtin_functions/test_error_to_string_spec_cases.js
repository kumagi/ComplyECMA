/*---
description: ssrlive/javascript builtin_functions::test_error_to_string_spec_cases
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let invalidReceiverThrows = false;
            let symbolMessageThrows = false;
            let toPrimitiveThrows = false;
            try {
                Error.prototype.toString.call(undefined);
            } catch (err) {
                invalidReceiverThrows = err instanceof TypeError;
            }
            try {
                Error.prototype.toString.call({ message: Symbol() });
            } catch (err) {
                symbolMessageThrows = err instanceof TypeError;
            }
            try {
                Error.prototype.toString.call({ message: { valueOf: undefined, toString: undefined } });
            } catch (err) {
                toPrimitiveThrows = err instanceof TypeError;
            }
            let errWithEmptyName = new Error("ErrorMessage");
            errWithEmptyName.name = "";
            let errWithoutMessage = new Error();
            errWithoutMessage.name = "";
            checkEval(invalidReceiverThrows &&
            symbolMessageThrows &&
            toPrimitiveThrows &&
            errWithEmptyName.toString() === "ErrorMessage" &&
            errWithoutMessage.toString() === "", "true");
        

;__ce.end(undefined);
