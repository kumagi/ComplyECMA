/*---
description: lumen tests::uri_decode_spec
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
decodeURI('%3B%2F%3F%3A%40%26%3D%2B%24%2C%23')
;
checkEval(decodeURIComponent('%3B%2F'), ";/");
checkEval(decodeURI('%41%62'), "Ab");
checkEval(decodeURIComponent('%F0%9D%8C%86').codePointAt(0).toString(16), "1d306");
checkEval(decodeURIComponent('%D0%AE'), "Ю");

;__ce.end(undefined);
