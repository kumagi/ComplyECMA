/*---
description: lumen bytecode::array_destructure::tests::custom_next_iterator_and_return_keep_protocol_observations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function pair(a){var [x,y]=a;return x+y;}
            function three(a){var [x,y,z]=a;return z;}
            assert(pair([2,3])===5);
            var proto=Object.getPrototypeOf([].values()),originalNext=proto.next,steps=0,closed=0;
            proto.next=function(){steps++;return {done:false,value:7};};
            proto.return=function(){closed++;return {};};
            assert(pair([2,3])===14&&steps===2&&closed===1);
            proto.next=originalNext;
            assert(pair([2,3])===5&&closed===2);
            assert(three([2,3])===undefined&&closed===2);
            delete proto.return;
            var originalValues=Array.prototype.values,originalIterator=Array.prototype[Symbol.iterator];
            function custom(){return {next:function(){return {done:false,value:4};},return:function(){closed++;return {};}};}
            Array.prototype.values=custom;Array.prototype[Symbol.iterator]=custom;
            assert(pair([2,3])===8&&closed===3);
            Array.prototype.values=originalValues;Array.prototype[Symbol.iterator]=originalIterator;
            var getters=0,a=[2,3];Object.defineProperty(a,'0',{get:function(){getters++;return 5;}});
            assert(pair(a)===8&&getters===1);
            var proxy=new Proxy([2,3],{get:function(t,k){return t[k];}});assert(pair(proxy)===5);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
