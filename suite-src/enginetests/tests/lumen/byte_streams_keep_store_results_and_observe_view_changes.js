/*---
description: lumen byte_streams_keep_store_results_and_observe_view_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function scale(a,b,n,x){
            let sum=0;
            for(let i=0;i<n;i++) sum+=(b[i]=a[i]*x);
            return sum;
        }
        function reverse(a,b,n){
            while(--n>=0) b[n]=a[n]^17;
            return n;
        }
        let buf=new ArrayBuffer(140,{maxByteLength:280}), a=new Uint8Array(buf,2,100);
        let b=new Uint8Array(buf,3), log=[];
        for(let j=0;j<40;j++){
            a.fill(j+1);
            log.push(scale(a,b,99,j/3),reverse(b,a,90),a[1],a[70],b[98]);
        }
        for(let x of [NaN,-0,Infinity,-7.25,1e20,-1e20]) {
            a.fill(1);
            log.push(scale(a,b,80,x),b[0],b[79]);
        }
        buf.resize(10);
        log.push(scale(a,b,90,3),b.join());
        buf.resize(140);
        a.fill(7);
        let clamped=new Uint8ClampedArray(100);
        log.push(scale(a,clamped,100,99),clamped[50]);
        let s=new Uint8Array(new SharedArrayBuffer(100));
        log.push(scale(a,s,100,99),s[50]);
        let count=0;
        let proxy=new Proxy(a,{get(t,k){count++;return t[k]}});
        log.push(scale(proxy,b,60,2),count);
        $262.detachArrayBuffer(buf);
        log.push(scale(a,b,10,1),b.length);
        checkEval(log.join(':'), "0:-1:17:0:0:0.6666666666666666:-1:17:0:0:3.9999999999999996:-1:17:0:0:396:-1:21:4:4:9600.000000000002:-1:83:66:65:22798.33333333334:-1:240:225:135:1522:-1:17:0:0:22241.333333333332:-1:27:10:142:39154.666666666664:-1:68:85:128:38406:-1:11:26:14:38466.666666666664:-1:29:12:36:42940.333333333336:-1:165:180:242:1348:-1:17:0:0:16354.000000000005:-1:21:4:17:32083.33333333338:-1:87:70:70:54960:-1:129:144:208:92560.00000000004:-1:187:170:170:70431.00000000001:-1:142:159:132:4278:-1:17:0:0:124304.33333333334:-1:225:240:240:105939.99999999997:-1:231:246:181:93002:-1:167:182:122:88432.66666666667:-1:61:44:73:94882.6666666666:-1:84:69:69:2312:-1:17:0:0:102066.66666666667:-1:229:244:216:118291.33333333331:-1:88:73:175:125460:-1:205:220:188:154634.6666666667:-1:188:173:78:111872.33333333333:-1:66:83:194:7930:-1:17:0:0:68189.66666666669:-1:81:64:149:1376:-1:17:0:0:132814:-1:67:82:198:137473.33333333334:-1:255:238:158:98326.66666666667:-1:89:72:72:7500:-1:17:0:0:233642.66666666674:-1:169:184:181:181082.6666666667:-1:195:210:146:151736:-1:121:104:72:NaN:0:0:0:0:0:NaN:0:0:-9004.5:249:0:100000000000000000000:0:0:-100000000000000000000:0:0:NaN:0,0,0,0,0,0,0:69300:255:69300:181:1522:60:NaN:0");
    

;__ce.end(undefined);
