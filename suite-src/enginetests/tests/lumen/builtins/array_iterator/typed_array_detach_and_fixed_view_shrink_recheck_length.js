/*---
description: lumen builtins::array_iterator::tests::typed_array_detach_and_fixed_view_shrink_recheck_length
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator state');} var expectedNativeStrict=false; var next=Object.getPrototypeOf([].values()).next; 
            var ta=new Uint8Array(2);ta[0]=9;ta[1]=8;var it=Array.prototype.values.call(ta);
            assert(it.next().value===9);$262.detachArrayBuffer(ta.buffer);
            var threw=false;try{it.next();}catch(e){threw=e.name==='TypeError';}assert(threw);
            var buffer=new ArrayBuffer(4,{maxByteLength:8});ta=new Uint8Array(buffer,0,4);ta[0]=7;
            it=Array.prototype.values.call(ta);assert(it.next().value===7);buffer.resize(1);
            threw=false;try{it.next();}catch(e){threw=e.name==='TypeError';}assert(threw);
        ; 'passed'
;
function assert(v){if(!v)throw new Error('iterator state');} var expectedNativeStrict=true; var next=Object.getPrototypeOf([].values()).next; 
            var ta=new Uint8Array(2);ta[0]=9;ta[1]=8;var it=Array.prototype.values.call(ta);
            assert(it.next().value===9);$262.detachArrayBuffer(ta.buffer);
            var threw=false;try{it.next();}catch(e){threw=e.name==='TypeError';}assert(threw);
            var buffer=new ArrayBuffer(4,{maxByteLength:8});ta=new Uint8Array(buffer,0,4);ta[0]=7;
            it=Array.prototype.values.call(ta);assert(it.next().value===7);buffer.resize(1);
            threw=false;try{it.next();}catch(e){threw=e.name==='TypeError';}assert(threw);
        ; checkEval('passed', "passed");
function assert(v){if(!v)throw new Error('iterator state');} var expectedNativeStrict=true; var next=Object.getPrototypeOf([].values()).next; 
            var ta=new Uint8Array(2);ta[0]=9;ta[1]=8;var it=Array.prototype.values.call(ta);
            assert(it.next().value===9);$262.detachArrayBuffer(ta.buffer);
            var threw=false;try{it.next();}catch(e){threw=e.name==='TypeError';}assert(threw);
            var buffer=new ArrayBuffer(4,{maxByteLength:8});ta=new Uint8Array(buffer,0,4);ta[0]=7;
            it=Array.prototype.values.call(ta);assert(it.next().value===7);buffer.resize(1);
            threw=false;try{it.next();}catch(e){threw=e.name==='TypeError';}assert(threw);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
