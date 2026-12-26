/*---
description: echojs function-proto1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function F() {}
F.prototype.toString = function () {
    return "";
};

(function () {
    console.log(F.prototype.toString());

    var f = {};
    console.log(f instanceof F);

    f = new F();
    console.log(f instanceof F);
})();

;__ce.end("\nfalse\ntrue\n");
