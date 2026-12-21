/*---
description: duk lex/test-lex-comments-shebang.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Shebang comments.
 */

/*===
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
===*/

function test() {
    // Not allowed in eval(), even if option is enabled.
    try {
        print(eval('#!/dummy\n1+2'));
    } catch (e) {
        print(e.name);
    }
    try {
        print(eval(' #!/dummy\n1+2'));
    } catch (e) {
        print(e.name);
    }
    try {
        print(eval('\n#!/dummy\n1+2'));
    } catch (e) {
        print(e.name);
    }

    // Not allowed in new Function(), even if option is enabled.
    try {
        print(new Function('#!/dummy\nreturn 1+2;')());
    } catch (e) {
        print(e.name);
    }
    try {
        print(new Function(' #!/dummy\nreturn 1+2;')());
    } catch (e) {
        print(e.name);
    }
    try {
        print(new Function('\n#!/dummy\nreturn 1+2;')());
    } catch (e) {
        print(e.name);
    }
}

test();


;__ce.end("SyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\n");
