/*---
description: lumen tests::jit_scheduler_active_handler_incoming_work_delivery_replays_late_guards_and_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active Handler WORK replay: ' + message;
        }
        function oneDelivery(preempt, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 0;
          work.a2[0] = payload;
          var device = new Packet(null, ID_WORKER, KIND_DEVICE);
          handler.v2 = device;
          var queued = preempt ? null : new Packet(null, ID_WORKER, KIND_DEVICE);
          var task = { seen: null, run: function(p) { this.seen = p; return null; } };
          var target = new TaskControlBlock(null, ID_WORKER, preempt ? 3 : 1,
                                            queued, task);
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, work, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          return [scheduler, handler, current, target, task, queued, work, device];
        }

        // W.a1 is read after incoming addTo. Generic replay must expose H.v1=W but leave H.v2,
        // D, target, and queueCount untouched when the accessor throws exactly once.
        var a1Case = oneDelivery(true, 81), a1Gets = 0, storedA1 = 0;
        Object.defineProperty(a1Case[6], 'a1', {
          get: function() { a1Gets++; throw 'a1'; },
          set: function(v) { storedA1 = v; }, configurable: true
        });
        var a1Error = '';
        try { a1Case[0].schedule(); } catch (e) { a1Error = e; }
        check(a1Error === 'a1' && a1Gets === 1 && a1Case[1].v1 === a1Case[6],
              'a1 accessor replay once');
        check(a1Case[1].v2 === a1Case[7] && a1Case[4].seen === null &&
              a1Case[0].queueCount === 0 && a1Case[2].queue === null &&
              a1Case[2].state === STATE_RUNNING, 'a1 checkpoint');

        // The indexed payload read follows H.v2 advancement in source order.
        var elemCase = oneDelivery(true, 82), elemGets = 0;
        Object.defineProperty(elemCase[6].a2, 0, {
          get: function() { elemGets++; throw 'elem'; }, configurable: true
        });
        var elemError = '';
        try { elemCase[0].schedule(); } catch (e) { elemError = e; }
        check(elemError === 'elem' && elemGets === 1 && elemCase[1].v1 === elemCase[6] &&
              elemCase[1].v2 === null, 'payload accessor source order');
        check(elemCase[7].a1 === 0 && elemCase[4].seen === null &&
              elemCase[0].queueCount === 0, 'payload checkpoint');

        var originalAdd = Packet.prototype.addTo, addHits = 0;
        Packet.prototype.addTo = function(queue) {
          addHits++;
          return originalAdd.call(this, queue);
        };
        var addCase = oneDelivery(true, 83);
        addCase[0].schedule();
        Packet.prototype.addTo = originalAdd;
        check(addHits === 1 && addCase[4].seen === addCase[7],
              'incoming addTo replacement once');

        var originalQueue = Scheduler.prototype.queue, queueHits = 0;
        Scheduler.prototype.queue = function(packet) {
          queueHits++;
          return originalQueue.call(this, packet);
        };
        var queueCase = oneDelivery(true, 84);
        queueCase[0].schedule();
        Scheduler.prototype.queue = originalQueue;
        check(queueHits === 1 && queueCase[4].seen === queueCase[7] &&
              queueCase[7].a1 === 84, 'queue replacement once');

        // A non-Null incoming link is moved by Active into C.queue before Handler clears W.link.
        // It is outside the narrow direct subset and must survive generic delivery/preemption.
        var linkCase = oneDelivery(true, 85);
        var successor = new Packet(null, ID_HANDLER_A, KIND_WORK);
        linkCase[6].link = successor;
        linkCase[0].schedule();
        check(linkCase[2].queue === successor && linkCase[6].link === null &&
              linkCase[2].state === STATE_RUNNABLE && linkCase[4].seen === linkCase[7],
              'incoming successor owner replay');

        // Preexisting H.v1 forces the full addTo path before delivery from H.v2.
        var oldCase = oneDelivery(true, 86);
        var oldWork = new Packet(null, ID_HANDLER_A, KIND_WORK);
        oldWork.a1 = 0;
        oldWork.a2[0] = 86;
        oldCase[1].v1 = oldWork;
        oldCase[0].schedule();
        check(oldCase[1].v1 === oldWork && oldWork.link === oldCase[6] &&
              oldWork.a1 === 1 && oldCase[6].link === null,
              'preexisting v1 replay');
        check(oldCase[4].seen === oldCase[7] && oldCase[7].a1 === 86,
              'preexisting v1 delivery');

        // D===W is valid source behavior. The second a1 store wins after the payload copy.
        var aliasScheduler = new Scheduler();
        var aliasHandler = new HandlerTask(aliasScheduler);
        var aliasPacket = new Packet(null, ID_WORKER, KIND_WORK);
        aliasPacket.a1 = 0;
        aliasPacket.a2[0] = 99;
        aliasHandler.v2 = aliasPacket;
        var aliasTask = { seen: null, run: function(p) { this.seen = p; return null; } };
        var aliasTarget = new TaskControlBlock(null, ID_WORKER, 3, null, aliasTask);
        var aliasCurrent = new TaskControlBlock(null, ID_HANDLER_A, 2,
                                                aliasPacket, aliasHandler);
        aliasScheduler.blocks[ID_WORKER] = aliasTarget;
        aliasScheduler.blocks[ID_HANDLER_A] = aliasCurrent;
        aliasScheduler.list = aliasCurrent;
        aliasScheduler.schedule();
        check(aliasTask.seen === aliasPacket && aliasPacket.a1 === 1 &&
              aliasPacket.id === ID_HANDLER_A && aliasPacket.link === null,
              'D equals W source order');
        check(aliasHandler.v1 === aliasPacket && aliasHandler.v2 === null &&
              aliasScheduler.queueCount === 1, 'D equals W graph');
        'ok'
        
});

;__ce.end(undefined);
