/*---
description: lumen private_array_aliasing_and_replaced_reducer
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function mix(a,b) { return (a*17 ^ b) | 0 }
    function scan(a) {
        var h=0;
        for(var i=0; i<a.length; i++) h=mix(h,a[i]);
        return h;
    }
    function make(){return [1,2,3]}
    function batch(n) {
        var a=make(), b=make(), alias=a, total=0;
        function add(i){ alias[i]=n+i; total+=alias[i]; }
        for(var i=0;i<3;i++) add(i);
        a.push(n);
        if(a===b || alias!==a) throw 17;
        return total+scan(b)+scan(alias)
    }
    function run(n) {
        var x=0;
        for(var i=0;i<100;i++) x+=batch(n+i);
        return x;
    }
    var first=run(1);

        var out=[first,run(-7),run(2147483647)],calls=0;
        var orig=mix;
        mix=function(h,x){calls++;return h-x};
        out.push(run(2),calls);
        mix=orig;
        var push=Array.prototype.push;
        Array.prototype.push=function(v){ calls++; return push.call(this,v+2) };
        var after=run(4);
        Array.prototype.push=push;
        out.push(after,calls,run(5));
        checkEval(out.join(','), "24791782,21082182,644268877966,-5750,700,26258930,800,26723358");
    

;__ce.end(undefined);
