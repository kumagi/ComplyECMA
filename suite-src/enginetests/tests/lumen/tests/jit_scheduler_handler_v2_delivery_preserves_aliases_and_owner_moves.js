/*---
description: lumen tests::jit_scheduler_handler_v2_delivery_preserves_aliases_and_owner_moves
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler v2 owners: ' + message;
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

        var direct = oneDelivery(1, 77);
        direct[0].schedule();
        check(direct[0].queueCount === 1, 'direct count');
        check(direct[1].v2 === null && direct[4].link === null, 'direct source');
        check(direct[4].a1 === 77 && direct[5].a1 === 2, 'direct numerics');
        check(direct[4].id === ID_HANDLER_A, 'direct id');
        check(direct[3].queue === direct[6] && direct[6].link === direct[4],
              'direct append');
        check(direct[2].state === STATE_SUSPENDED && direct[0].currentTcb === null,
              'direct suspension');

        // Valid aliases currently replay at the transaction head. These assertions pin the
        // source-order behavior so a future alias-specialized commit cannot silently drift.
        var queueIsPacket = oneDelivery(3, 70);
        var successor = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        successor.a2[0] = 91;
        queueIsPacket[4].link = successor;
        queueIsPacket[3].queue = queueIsPacket[4];
        queueIsPacket[0].schedule();
        check(queueIsPacket[1].v2 === successor, 'Q=P successor');
        check(queueIsPacket[4].link === queueIsPacket[4], 'Q=P self append');
        check(queueIsPacket[3].queue === queueIsPacket[4], 'Q=P queue');

        var workIsPacket = oneDelivery(1, 88);
        workIsPacket[1].v1 = workIsPacket[4];
        workIsPacket[4].a1 = 1;
        workIsPacket[4].a2[1] = 88;
        workIsPacket[0].schedule();
        check(workIsPacket[4].a1 === 2, 'W=P ordered a1 writes');
        check(workIsPacket[6].link === workIsPacket[4], 'W=P append');

        var queueIsWork = oneDelivery(1, 66);
        queueIsWork[3].queue = queueIsWork[5];
        queueIsWork[0].schedule();
        check(queueIsWork[5].link === queueIsWork[4], 'Q=W append');
        check(queueIsWork[5].a1 === 2 && queueIsWork[4].a1 === 66,
              'Q=W distinct fields');

        var linkIsQueue = oneDelivery(3, 65);
        linkIsQueue[4].link = linkIsQueue[6];
        linkIsQueue[0].schedule();
        check(linkIsQueue[1].v2 === linkIsQueue[6], 'L=Q transfer');
        check(linkIsQueue[6].link === linkIsQueue[4], 'L=Q append');

        var selfSource = oneDelivery(3, 64);
        selfSource[4].link = selfSource[4];
        selfSource[0].schedule();
        check(selfSource[1].v2 === selfSource[4], 'L=P transfer');
        check(selfSource[4].link === null && selfSource[6].link === selfSource[4],
              'L=P queue clear');

        var lastOwner = oneDelivery(3, 63);
        lastOwner[4].link = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        lastOwner[4].link.a2[0] = 92;
        lastOwner[0].schedule();
        check(lastOwner[1].v2.a2[0] === 92, 'last-owner successor');
        check(lastOwner[4].link === null && lastOwner[6].link === lastOwner[4],
              'last-owner packet move');
        'ok'
        
});

;__ce.end(undefined);
