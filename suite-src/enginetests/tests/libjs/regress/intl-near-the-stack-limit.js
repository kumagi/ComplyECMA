/*---
description: libjs regress/intl-near-the-stack-limit.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
// https://github.com/LadybirdBrowser/ladybird/issues/15779
test("Intl operations near the stack limit throw a catchable error", () => {
    function compare() {
        try {
            compare();
        } catch (e) {}
        "ß".localeCompare("a");
    }
    function format() {
        try {
            format();
        } catch (e) {}
        new Intl.DateTimeFormat().format();
    }
    function formatToParts() {
        try {
            formatToParts();
        } catch (e) {}
        new Intl.DateTimeFormat().formatToParts();
    }
    expect(compare).not.toThrow();
    expect(format).not.toThrow();
    expect(formatToParts).not.toThrow();
});

;__ce.end(undefined);
