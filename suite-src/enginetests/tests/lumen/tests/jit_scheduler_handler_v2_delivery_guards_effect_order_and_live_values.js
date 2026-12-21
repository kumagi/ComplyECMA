/*---
description: lumen tests::jit_scheduler_handler_v2_delivery_guards_effect_order_and_live_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler v2 guards: ' + message;
        }
        function oneDelivery(count, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = count;
          work.a2[count] = payload;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var queued = new Packet(null, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 1, queued, {
            run: function() { return null; }
          });
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, null, handler);
          current.state = STATE_RUNNING;
          handler.v1 = work;
          handler.v2 = packet;
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = null;
          scheduler.list = current;
          return [scheduler, handler, current, target, packet, work, queued];
        }

        // The region must use the count local captured before this getter changes Handler.v1.
        var changed = oneDelivery(0, 10);
        var oldWork = changed[5];
        var newWork = new Packet(null, ID_HANDLER_A, KIND_WORK);
        newWork.a1 = 0;
        newWork.a2[1] = 81;
        Object.defineProperty(oldWork, 'a1', {
          get: function() { changed[1].v1 = newWork; return 1; }, configurable: true
        });
        changed[0].schedule();
        check(changed[4].a1 === 81 && newWork.a1 === 2, 'captured count');
        check(changed[6].link === changed[4], 'changed work append');

        var hole = oneDelivery(1, 11);
        delete hole[5].a2[1];
        Array.prototype[1] = 73;
        hole[0].schedule();
        delete Array.prototype[1];
        check(hole[4].a1 === 73, 'inherited payload hole');

        var element = oneDelivery(1, 12), elementGets = 0;
        Object.defineProperty(element[5].a2, '1', {
          get: function() { elementGets++; return 74; }, configurable: true
        });
        element[0].schedule();
        check(elementGets === 1 && element[4].a1 === 74, 'payload getter');

        var payloadObject = { marker: 75 };
        var objectPayload = oneDelivery(1, payloadObject);
        objectPayload[0].schedule();
        check(objectPayload[4].a1 === payloadObject, 'object payload ownership');

        var originalAdd = Packet.prototype.addTo, addHits = 0;
        Packet.prototype.addTo = function(queue) {
          addHits++;
          return originalAdd.call(this, queue);
        };
        var addCase = oneDelivery(1, 76);
        addCase[0].schedule();
        Packet.prototype.addTo = originalAdd;
        check(addHits === 1 && addCase[6].link === addCase[4], 'addTo replacement');

        var linkCase = oneDelivery(1, 77), storedLink = null;
        var linkGets = 0, linkSets = 0;
        Object.defineProperty(linkCase[4], 'link', {
          get: function() { linkGets++; return storedLink; },
          set: function(value) { linkSets++; storedLink = value; }, configurable: true
        });
        linkCase[0].schedule();
        check(linkGets > 0 && linkSets > 0 && storedLink === null, 'packet link accessor');
        check(linkCase[6].link === linkCase[4], 'packet link accessor append');

        var twoNode = oneDelivery(1, 78);
        var tail = new Packet(null, ID_WORKER, KIND_DEVICE);
        twoNode[6].link = tail;
        twoNode[0].schedule();
        check(twoNode[6].link === tail && tail.link === twoNode[4], 'two-node replay');

        var undefinedLink = oneDelivery(1, 79);
        undefinedLink[6].link = undefined;
        undefinedLink[0].schedule();
        check(undefinedLink[6].link === undefinedLink[4], 'undefined queued link');
        var ddaLink = oneDelivery(1, 80);
        ddaLink[6].link = $262.IsHTMLDDA;
        ddaLink[0].schedule();
        check(ddaLink[6].link === ddaLink[4], 'HTMLDDA queued link');

        // Missing target returns before Scheduler.queue's own writes, but Handler's three writes
        // have already happened and must be replayed exactly once.
        var missing = oneDelivery(1, 82);
        var missingSuccessor = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        missing[4].link = missingSuccessor;
        missing[0].blocks[ID_WORKER] = null;
        missing[0].schedule();
        check(missing[1].v2 === missingSuccessor, 'missing source transfer');
        check(missing[4].a1 === 82 && missing[5].a1 === 2, 'missing Handler writes');
        check(missing[0].queueCount === 0, 'missing queue count');
        check(missing[4].link === missingSuccessor && missing[4].id === ID_WORKER,
              'missing packet untouched');

        // An id setter throws after queueCount and packet.link, but before target mutation.
        var idThrow = oneDelivery(1, 83), idValue = ID_WORKER, idSets = 0;
        Object.defineProperty(idThrow[4], 'id', {
          get: function() { return idValue; },
          set: function(value) { idSets++; throw 'id boom'; }, configurable: true
        });
        var idError = '';
        try { idThrow[0].schedule(); } catch (e) { idError = e; }
        check(idError === 'id boom' && idSets === 1, 'id throw once');
        check(idThrow[1].v2 === null && idThrow[4].a1 === 83 && idThrow[5].a1 === 2,
              'id throw Handler effects');
        check(idThrow[0].queueCount === 1 && idThrow[4].link === null,
              'id throw queue prefix');
        check(idThrow[6].link === null, 'id throw target untouched');

        // The tail setter throws after every queue prefix write and before target.queue's no-op.
        var tailThrow = oneDelivery(1, 84), tailValue = null, tailSets = 0;
        Object.defineProperty(tailThrow[6], 'link', {
          get: function() { return tailValue; },
          set: function(value) { tailSets++; throw 'tail boom'; }, configurable: true
        });
        var tailError = '';
        try { tailThrow[0].schedule(); } catch (e) { tailError = e; }
        check(tailError === 'tail boom' && tailSets === 1, 'tail throw once');
        check(tailThrow[1].v2 === null && tailThrow[4].a1 === 84 && tailThrow[5].a1 === 2,
              'tail throw Handler effects');
        check(tailThrow[0].queueCount === 1 && tailThrow[4].link === null,
              'tail throw queue prefix');
        check(tailThrow[4].id === ID_HANDLER_A && tailThrow[3].queue === tailThrow[6],
              'tail throw target state');
        'ok'
        
});

;__ce.end(undefined);
