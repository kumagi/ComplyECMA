/*---
description: libjs syntax/dynamic-import-usage.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("parsing", () => {
    test("can parse call import call", () => {
        expect("import('a')").toEval();
        expect("import('a', )").toEval();
        expect("import('a', {options: true})").toEval();
    });

    test("parenthesized import call can be used as a new callee", () => {
        expect("new import('a')").not.toEval();
        expect("new (import('a'), function() {})").toEval();
    });

    test("does not crash on unexpected tokens after import", () => {
        expect("f = import('a')").toEval();

        expect("f= import").not.toEval();
        expect("f= import;").not.toEval();
        expect("f= import?").not.toEval();
        expect("f= import'").not.toEval();
        expect("f= import 'a'").not.toEval();
        expect("f= import['a']").not.toEval();
    });
});

;__ce.end(undefined);
