/*---
description: duk bi-proxy/test-bi-proxy-existence.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
Proxy exists: true function
Proxy.length: 2
Proxy.name: Proxy
Proxy desc: writable=true enumerable=false configurable=true
Proxy.revocable exists: true function
Proxy.revocable.length: 2
Proxy.revocable.name: revocable
Proxy.revocable desc: writable=true enumerable=false configurable=true
===*/

function proxyExistenceTest() {
    var pd;

    print('Proxy exists:', 'Proxy' in this, typeof this.Proxy);
    print('Proxy.length:', this.Proxy.length);
    print('Proxy.name:', this.Proxy.name);
    pd = Object.getOwnPropertyDescriptor(this, 'Proxy');
    if (pd) {
        print('Proxy desc:', 'writable=' + pd.writable, 'enumerable=' + pd.enumerable,
              'configurable=' + pd.configurable);
    }

    print('Proxy.revocable exists:', 'revocable' in this.Proxy, typeof this.Proxy.revocable);
    print('Proxy.revocable.length:', this.Proxy.revocable.length);
    print('Proxy.revocable.name:', this.Proxy.revocable.name);
    pd = Object.getOwnPropertyDescriptor(this.Proxy, 'revocable');
    if (pd) {
        print('Proxy.revocable desc:', 'writable=' + pd.writable, 'enumerable=' + pd.enumerable,
              'configurable=' + pd.configurable);
    }
}

proxyExistenceTest();


;__ce.end("Proxy exists: true function\nProxy.length: 2\nProxy.name: Proxy\nProxy desc: writable=true enumerable=false configurable=true\nProxy.revocable exists: true function\nProxy.revocable.length: 2\nProxy.revocable.name: revocable\nProxy.revocable desc: writable=true enumerable=false configurable=true\n");
