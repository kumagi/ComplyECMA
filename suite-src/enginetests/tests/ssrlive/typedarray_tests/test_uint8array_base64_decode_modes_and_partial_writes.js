/*---
description: ssrlive/javascript typedarray_tests::test_uint8array_base64_decode_modes_and_partial_writes
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let strictRejectsNonCanonicalBits = false;
        try {
            Uint8Array.fromBase64("ZXhhZh==", { lastChunkHandling: "strict" });
        } catch (error) {
            strictRejectsNonCanonicalBits = error instanceof SyntaxError;
        }
        const looseNonCanonicalBits = Uint8Array.fromBase64("ZXhhZh==").join(",");
        const stoppedNonCanonicalBits = Uint8Array.fromBase64("ZXhhZh==", { lastChunkHandling: "stop-before-partial" }).join(",");
        const stopped = Uint8Array.fromBase64("Zm9vY", { lastChunkHandling: "stop-before-partial" }).join(",");
        const target = new Uint8Array(3);
        const { read, written } = target.setFromBase64("Zm9v");
        checkEval([strictRejectsNonCanonicalBits, looseNonCanonicalBits, stoppedNonCanonicalBits, stopped, read, written, target.join(",")].join("|"), "true|101,120,97,102|101,120,97,102|102,111,111|4|3|102,111,111");
    

;__ce.end(undefined);
