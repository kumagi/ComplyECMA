/*---
description: lumen bytecode::array_iterator_step::tests::body_growth_shrink_holes_and_proxy_use_each_steps_live_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            function changing(a){var sum=0;for(var x of a){sum+=x;if(x===1)a.push(4);if(x===2)a.length=2;}return sum;}
            assert(changing([1,2,3])===3);
            function sum(a){var total=0;for(var x of a)total+=x;return total;}
            var a=[,2],reads=0,parent=Object.create(Array.prototype);
            Object.defineProperty(parent,'0',{get:function(){reads++;return 5;}});Object.setPrototypeOf(a,parent);
            assert(sum(a)===7&&reads===1);
            var traps=0,proxy=new Proxy([3,4],{get:function(t,k){traps++;return t[k];}});
            assert(sum(proxy)===7&&traps>0);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
