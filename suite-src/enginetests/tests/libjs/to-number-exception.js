/*---
description: libjs to-number-exception.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
const message = "oops, Value::to_number() failed";

const o = {
    toString() {
        throw new Error(message);
    },
};

test("basic functionality", () => {
    expect(() => {
        +o;
    }).toThrowWithMessage(Error, message);

    expect(() => {
        o - 1;
    }).toThrowWithMessage(Error, message);

    expect(() => {
        "foo".charAt(o);
    }).toThrowWithMessage(Error, message);

    expect(() => {
        "bar".repeat(o);
    }).toThrowWithMessage(Error, message);
});

;__ce.end(undefined);
