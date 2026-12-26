/*---
description: lebjs parsing/comments.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// this is a comment
// it should be ignored
function/* comments

can go anywhere
*/ name() {
    return/*1234*/5678
}

Test.expect/*
*/(/**/5678/*
*/, name/**/(/*
        */)/*
*/)
;__ce.end(undefined);
