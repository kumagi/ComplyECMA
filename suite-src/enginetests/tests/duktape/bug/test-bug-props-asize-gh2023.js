/*---
description: duk bug/test-bug-props-asize-gh2023.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/2023
 */

/*===
===*/

function mapchar ( v ) { }
var input ;
var round ;
input = [ ] ;
input[ 65536 ] = 0 ;
input.map( mapchar ).join( '' );


;__ce.end("");
