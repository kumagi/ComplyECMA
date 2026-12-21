/*---
description: duk regexp/test-regexp-identity-escape.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
var r;
var src;
var txt;
var i;

/*===
/\z/
===*/

/*
 *  '\z' is not a valid escape: it is close to being an IdentityEscape,
 *  but an IdentityEscape can only be:
 *
 *     SourceCharacter but not IdentifierPart
 *     <ZWJ>
 *     <ZWNJ>
 *
 *  However, with ES2015 Annex B support this is accepted by Duktape (matching
 *  both Rhino and V8).
 */

// wrap in eval because it's a SyntaxError
r = eval("/\\z/");
print(r.toString());

/*===
47
8205
47
47
92
8205
47
===*/

/* ZWJ
 *
 * http://en.wikipedia.org/wiki/Zero-width_joiner
 *
 * Avoid printing the character explicitly.
 */

src = '\u200d';
r = new RegExp(src);
txt = r.toString();
for (i = 0; i < txt.length; i++) {
    print(txt.charCodeAt(i));
}

// ZWJ in an identity escape
src = '\\' + '\u200d';
r = new RegExp(src);
txt = r.toString();
for (i = 0; i < txt.length; i++) {
    print(txt.charCodeAt(i));
}

/*===
47
8204
47
47
92
8204
47
===*/

/* ZWNJ
 *
 * http://en.wikipedia.org/wiki/Zero-width_non-joiner
 */

src = '\u200c';
r = new RegExp(src);
txt = r.toString();
for (i = 0; i < txt.length; i++) {
    print(txt.charCodeAt(i));
}

// ZWNJ in an identity escape
src = '\\' + '\u200c';
r = new RegExp(src);
txt = r.toString();
for (i = 0; i < txt.length; i++) {
    print(txt.charCodeAt(i));
}


;__ce.end("/\\z/\n47\n8205\n47\n47\n92\n8205\n47\n47\n8204\n47\n47\n92\n8204\n47\n");
