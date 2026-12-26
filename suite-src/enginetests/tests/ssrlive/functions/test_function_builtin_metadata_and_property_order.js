/*---
description: ssrlive/javascript functions::test_function_builtin_metadata_and_property_order
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let applyName = Object.getOwnPropertyDescriptor(Function.prototype.apply, "name");
            let applyLength = Object.getOwnPropertyDescriptor(Function.prototype.apply, "length");
            let callName = Object.getOwnPropertyDescriptor(Function.prototype.call, "name");
            let props = Object.getOwnPropertyNames(Function);
            checkEval(applyName.value === "apply" &&
            applyName.writable === false &&
            applyName.enumerable === false &&
            applyName.configurable === true &&
            applyLength.value === 2 &&
            applyLength.writable === false &&
            applyLength.enumerable === false &&
            applyLength.configurable === true &&
            callName.value === "call" &&
            props.indexOf("length") >= 0 &&
            props.indexOf("name") === props.indexOf("length") + 1, "true");
        

;__ce.end(undefined);
