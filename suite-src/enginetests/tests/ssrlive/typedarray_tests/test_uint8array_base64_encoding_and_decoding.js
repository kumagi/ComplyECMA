/*---
description: ssrlive/javascript typedarray_tests::test_uint8array_base64_encoding_and_decoding
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const standard = new Uint8Array([102, 111, 111]).toBase64();
        const urlSafe = new Uint8Array([255, 255]).toBase64({ alphabet: "base64url", omitPadding: true });
        const decoded = Uint8Array.fromBase64("Zm9v").join(",");
        const decodedUrlSafe = Uint8Array.fromBase64("__8", { alphabet: "base64url" }).join(",");
        const loosePartial = Uint8Array.fromBase64("Zh").join(",");
        checkEval([standard, urlSafe, decoded, decodedUrlSafe, loosePartial].join("|"), "Zm9v|__8|102,111,111|255,255|102");
    

;__ce.end(undefined);
