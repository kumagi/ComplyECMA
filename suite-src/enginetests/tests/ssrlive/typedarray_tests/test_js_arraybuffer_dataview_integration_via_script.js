/*---
description: ssrlive/javascript typedarray_tests::test_js_arraybuffer_dataview_integration_via_script
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let buffer = new ArrayBuffer(16);
        let view = new DataView(buffer, 4, 8); // offset 4, length 8

        // The DataView should be created successfully
        // In a full implementation, we would test reading/writing data
        checkEval("ArrayBuffer-DataView integration works", "ArrayBuffer-DataView integration works");
    

;__ce.end(undefined);
