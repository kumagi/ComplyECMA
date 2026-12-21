/*---
description: lumen tests::gc_rechecks_proxy_edges_after_mutation_and_revocation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const { proxy, revoke } = Proxy.revocable({}, {});
        $262.gc();
        proxy.child = { answer: 42 };
        $262.gc();
        const answer = proxy.child.answer;
        revoke();
        $262.gc();
        let revoked = false;
        try { proxy.child; } catch (e) { revoked = e instanceof TypeError; }
        checkEval([answer, revoked].join(), "42,true");
        

;__ce.end(undefined);
