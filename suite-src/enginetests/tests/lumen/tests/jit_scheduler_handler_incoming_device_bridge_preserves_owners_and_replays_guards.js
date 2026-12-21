/*---
description: lumen tests::jit_scheduler_handler_incoming_device_bridge_preserves_owners_and_replays_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler incoming: ' + message;
        }
        function oneIncoming(link, count, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = count;
          work.a2[count] = payload;
          var packet = new Packet(link, ID_WORKER, KIND_DEVICE);
          var queued = new Packet(null, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 1, queued, {
            run: function() { return null; }
          });
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, packet, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          handler.v1 = work;
          // Deliberately omit packet from the returned roots. A successful bridge must preserve
          // it through both skipped inline frames until the target queue receives the owner.
          return [scheduler, handler, current, target, work, queued];
        }

        var direct = oneIncoming(null, 1, 77);
        direct[0].schedule();
        var delivered = direct[3].queue.link;
        check(direct[0].queueCount === 1, 'direct queue count');
        check(delivered.a1 === 77 && delivered.id === ID_HANDLER_A,
              'direct packet fields');
        check(delivered.link === null && direct[4].a1 === 2 && direct[1].v2 === null,
              'direct Handler state');
        check(direct[2].queue === null && direct[2].state === STATE_SUSPENDED &&
              direct[0].currentId === ID_HANDLER_A && direct[0].currentTcb === null,
              'direct active state');

        // A successor is moved into current.queue by TaskControlBlock.run before Handler runs.
        // The bridge's pre-prefix Null-link guard must replay, after which both packets are
        // delivered once without losing the successor's last hidden owner.
        var successor = new Packet(null, ID_WORKER, KIND_DEVICE);
        successor.a2[0] = 91;
        var linked = oneIncoming(successor, 1, 81);
        linked[0].schedule();
        var first = linked[3].queue.link;
        check(linked[0].queueCount === 2 && first.a1 === 81, 'linked deliveries');
        check(first.link === successor && successor.link === null, 'linked owners');
        check(successor.a1 === linked[4].a2[2] && linked[4].a1 === 3,
              'linked cursor');
        check(linked[2].queue === null && linked[2].state === STATE_SUSPENDED,
              'linked suspension');

        // An observable kind read makes the generic Active fast path materialize and replay.
        // The getter must nevertheless observe only the source-ordered Active effects: currentId
        // and the queue/state prefix, but none of HandlerTask.run's writes.
        var early = oneIncoming(null, 1, 80);
        var earlyPacket = early[2].queue, kindThrows = 0;
        Object.defineProperty(earlyPacket, 'kind', {
          get: function() { kindThrows++; throw 'kind boom'; }, configurable: true
        });
        var kindError = '';
        try { early[0].schedule(); } catch (e) { kindError = e; }
        check(kindError === 'kind boom' && kindThrows === 1, 'early throw once');
        check(early[2].queue === null && early[2].state === STATE_RUNNING &&
              early[0].currentId === ID_HANDLER_A && early[0].currentTcb === early[2],
              'early active checkpoint');
        check(early[1].v2 === null && early[4].a1 === 1 &&
              early[0].queueCount === 0 && early[3].queue === early[5],
              'early Handler untouched');

        var originalAdd = Packet.prototype.addTo, addHits = 0;
        Packet.prototype.addTo = function(queue) {
          addHits++;
          return originalAdd.call(this, queue);
        };
        var methodCase = oneIncoming(null, 1, 82);
        methodCase[0].schedule();
        Packet.prototype.addTo = originalAdd;
        check(addHits === 2 && methodCase[3].queue.link.a1 === 82,
              'method replacement replay');

        var kindCase = oneIncoming(null, 1, 83);
        var kindPacket = kindCase[2].queue, kindGets = 0;
        Object.defineProperty(kindPacket, 'kind', {
          get: function() { kindGets++; return KIND_DEVICE; }, configurable: true
        });
        kindCase[0].schedule();
        check(kindGets === 1 && kindCase[3].queue.link === kindPacket,
              'kind getter replay');

        // Handler.v1 is observed after the incoming Packet.addTo side effects. A late throw must
        // therefore see the active-prefix and addTo effects exactly once, but no delivery writes.
        var throwCase = oneIncoming(null, 1, 84);
        var throwPacket = throwCase[2].queue, v1Gets = 0;
        Object.defineProperty(throwCase[1], 'v1', {
          get: function() { v1Gets++; throw 'v1 boom'; }, configurable: true
        });
        var error = '';
        try { throwCase[0].schedule(); } catch (e) { error = e; }
        check(error === 'v1 boom' && v1Gets === 1, 'late throw once');
        check(throwCase[2].queue === null && throwCase[2].state === STATE_RUNNING &&
              throwCase[0].currentId === ID_HANDLER_A &&
              throwCase[0].currentTcb === throwCase[2], 'late active effects');
        check(throwCase[1].v2 === throwPacket && throwPacket.link === null,
              'late addTo effects');
        check(throwCase[0].queueCount === 0 && throwCase[3].queue === throwCase[5] &&
              throwCase[5].link === null && throwCase[0].currentTcb === throwCase[2],
              'late target untouched');
        'ok'
        
});

;__ce.end(undefined);
