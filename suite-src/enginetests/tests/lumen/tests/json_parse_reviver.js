/*---
description: lumen tests::json_parse_reviver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.parse('{"a":1,"b":2}', (k,v)=> typeof v==='number'? v*10 : v).a
;
var o=JSON.parse('{"x":1,"y":2}', (k,v)=> k==='y'? undefined : v); checkEval('y' in o, "false");
var ks=[]; JSON.parse('{"a":[1,2]}', function(k,v){ks.push(k);return v;}); checkEval(ks.join(','), "0,1,a,");

;__ce.end(undefined);
