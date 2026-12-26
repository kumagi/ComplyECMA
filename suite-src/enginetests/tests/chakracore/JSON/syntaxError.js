/*---
description: chakracore JSON/syntaxError.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

try { JSON.parse(''); } catch(e) { WScript.Echo(e); }
try { JSON.parse('--'); } catch(e) { WScript.Echo(e); }
try { JSON.parse('{"asdf  }'); } catch(e) { WScript.Echo(e); }
try { JSON.parse('{"asdf" }'); } catch(e) { WScript.Echo(e); }
try { JSON.parse('{"asdf":1'); } catch(e) { WScript.Echo(e); }
try { JSON.parse("[23"); } catch(e) { WScript.Echo(e); }
try { JSON.parse("[23,]"); } catch(e) { WScript.Echo(e); }

;__ce.end("SyntaxError: JSON.parse Error: Unexpected input at position:0\nSyntaxError: JSON.parse Error: Invalid number at position:2\nSyntaxError: JSON.parse Error: Unterminated string constant at position:9\nSyntaxError: JSON.parse Error: Expected ':' at position:9\nSyntaxError: JSON.parse Error: Expected '}' at position:9\nSyntaxError: JSON.parse Error: Expected ']' at position:3\nSyntaxError: JSON.parse Error: Invalid character at position:5\n");
