/*---
description: sm js1_8_5/regress/regress-551763-0.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
    var o = {'arguments': 42};
    with (o) { // Definitely forces heavyweight.
        // Note syntax is not a property access.
        reportCompare(delete arguments, true,
                      "arguments property deletion within with block");
    }
    reportCompare('arguments' in o, false,
                  "property deletion observable");
})();

(function() {
    var o = {'arguments': 42};
    delete o.arguments;
    reportCompare('arguments' in o, false,
                  "arguments property deletion with property access syntax");
})();

(function() {
    var arguments = 42; // Forces heavyweight.
    reportCompare(delete arguments, false,
                  "arguments variable");
})();

(function() {
    reportCompare(delete arguments, false, "arguments object");
})();

;__ce.end(undefined);
