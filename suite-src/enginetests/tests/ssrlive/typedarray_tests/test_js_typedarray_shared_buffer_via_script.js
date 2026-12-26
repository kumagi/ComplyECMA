/*---
description: ssrlive/javascript typedarray_tests::test_js_typedarray_shared_buffer_via_script
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let buffer = new ArrayBuffer(16);
        let int32View = new Int32Array(buffer);
        let uint8View = new Uint8Array(buffer);

        // Test basic assignment and access
        int32View[0] = 42;
        let result = int32View[0];
        checkEval(result, "42");
    

;__ce.end(undefined);
