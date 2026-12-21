/*---
description: lumen tests::json_stringify_space_and_replacer_tostring
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify({a:1}, null, Object(2))
;

            var s=new String('x'); s.toString=function(){return 'k';};
            checkEval(JSON.stringify({k:1, x:2}, [s]), "{\"k\":1}");
        
BigInt.prototype.toJSON=function(){return 'big';}; var r=JSON.stringify(5n); delete BigInt.prototype.toJSON; checkEval(r, "\"big\"");

;__ce.end(undefined);
