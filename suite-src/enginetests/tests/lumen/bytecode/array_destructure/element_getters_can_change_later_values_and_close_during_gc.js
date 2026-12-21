/*---
description: lumen bytecode::array_destructure::tests::element_getters_can_change_later_values_and_close_during_gc
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            var log='',proto=Object.getPrototypeOf([].values());
            function pair(a){var [x,y]=a;log+='body,';$262.gc();return x.v+y.v;}
            assert(pair([{v:2},{v:3}])===5);log='';
            var a=[0,0];Object.defineProperty(a,'0',{get:function(){
                log+='first,';
                Object.defineProperty(a,'1',{get:function(){log+='second,';$262.gc();return {v:7};},configurable:true});
                Object.defineProperty(proto,'return',{get:function(){
                    log+='return-get,';return function(){log+='return-call,';$262.gc();return {};};
                },configurable:true});
                $262.gc();return {v:5};
            }});
            assert(pair(a)===12&&log==='first,second,return-get,return-call,body,');
            delete proto.return;log='';assert(pair([{v:2},{v:3}])===5);
            ; checkEval('passed', "passed");

;__ce.end(undefined);
