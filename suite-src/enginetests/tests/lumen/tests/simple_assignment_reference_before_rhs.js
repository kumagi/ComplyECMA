/*---
description: lumen tests::simple_assignment_reference_before_rhs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var order='';var b={};function p(){order+='p';return 'k'}function r(){order+='r';return 1}b[p()]=r();order
;
var hit=false;var k={toString(){hit=true;return 'x'}};var b=null;var name='none';try{b[k]=1}catch(e){name=e.constructor.name}checkEval(name+':'+hit, "TypeError:false");
var n=0;var o={};function base(){n++;return o}base().x=5;checkEval(n+':'+o.x, "1:5");

;__ce.end(undefined);
