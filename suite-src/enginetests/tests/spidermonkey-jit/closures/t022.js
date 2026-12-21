/*---
description: jit closures/t022.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'nocrash,';

function jQuery(a, c) {
}
jQuery.fn = {};
(function() {
    var e =
["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"];
    for (var i = 0; i < e.length; i++) {
        new function() {
            var o = e[i];
            jQuery.fn[o] = function(f) {
                return this.bind(o, f);
            }
        };
    }
})();


appendToActual('nocrash')


assertEq(actual, expected)

;__ce.end(undefined);
