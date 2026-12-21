/*---
description: lumen tests::jit_scheduler_graph_active_device_packet_fallback_preserves_graph_and_last_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph Active Device fallback owners: ' + message;
        }
        function oneHold(kind, code) {
          var scheduler = new Scheduler();
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);

          var packet = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
          packet.a1 = code;
          packet.a2[0] = { code: code + 1000 };
          if (kind === 'object') {
            packet.link = new Packet(null, ID_DEVICE_B, KIND_DEVICE);
            packet.link.a1 = code + 1;
            packet.link.a2[0] = { code: code + 2000 };
          } else if (kind === 'self') {
            packet.link = packet;
          } else if (kind === 'undefined') {
            packet.link = undefined;
          }
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, packet);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);

          // Preserve the exact six-record graph while ensuring that the single Device hold is
          // the only runnable role. The packet, successor, and payload markers have no roots
          // outside the TCB/task graph after this helper returns.
          for (var id = 0; id < NUMBER_OF_IDS; id++) {
            if (id !== ID_DEVICE_A) scheduler.blocks[id].state = STATE_HELD;
          }
          return [scheduler, scheduler.blocks[ID_DEVICE_A],
                  scheduler.blocks[ID_DEVICE_A].task];
        }

        var nullCase = oneHold('null', 31);
        nullCase[0].holdCount = 1.25;
        nullCase[0].schedule();
        check(nullCase[0].holdCount === 2.25 &&
              nullCase[1].state === STATE_HELD && nullCase[1].queue === null,
              'Null state/IEEE count/queue');
        check(nullCase[2].v1 !== null && nullCase[2].v1.link === null &&
              nullCase[2].v1.a1 === 31 && nullCase[2].v1.a2[0].code === 1031,
              'Null packet last owner');

        var objectCase = oneHold('object', 41);
        objectCase[0].schedule();
        var objectPacket = objectCase[2].v1;
        var objectSuccessor = objectCase[1].queue;
        check(objectCase[0].holdCount === 1 &&
              objectCase[1].state === (STATE_RUNNABLE | STATE_HELD),
              'object state/count');
        check(objectPacket !== null && objectSuccessor !== null &&
              objectPacket.link === objectSuccessor &&
              objectSuccessor.link === null && objectSuccessor.a1 === 42,
              'P.link and C.queue share successor');
        check(objectPacket.a2[0].code === 1041 &&
              objectSuccessor.a2[0].code === 2041,
              'object packet and successor last owners');

        var selfCase = oneHold('self', 51);
        selfCase[0].schedule();
        var selfPacket = selfCase[2].v1;
        check(selfCase[0].holdCount === 1 &&
              selfCase[1].state === (STATE_RUNNABLE | STATE_HELD),
              'self state/count');
        check(selfPacket !== null && selfCase[1].queue === selfPacket &&
              selfPacket.link === selfPacket && selfPacket.a2[0].code === 1051,
              'self P.link/C.queue/Device.v1 owners');

        var undefinedCase = oneHold('undefined', 61);
        undefinedCase[0].schedule();
        check(undefinedCase[0].holdCount === 1 &&
              undefinedCase[1].state === STATE_HELD &&
              undefinedCase[1].queue === undefined,
              'Undefined state/count/queue');
        check(undefinedCase[2].v1 !== null &&
              undefinedCase[2].v1.link === undefined &&
              undefinedCase[2].v1.a2[0].code === 1061,
              'Undefined packet last owner');

        // Device B holds directly into Device A. This exercises Device role routing through
        // generic packet materialization for two consecutive holds.
        function twoHolds() {
          var scheduler = new Scheduler();
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          var packetA = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
          var packetB = new Packet(null, ID_DEVICE_B, KIND_DEVICE);
          packetA.a1 = 91; packetB.a1 = 92;
          packetA.a2[0] = { code: 1091 }; packetB.a2[0] = { code: 1092 };
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, packetA);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, packetB);
          for (var id = 0; id < ID_DEVICE_A; id++) scheduler.blocks[id].state = STATE_HELD;
          return [scheduler, scheduler.blocks[ID_DEVICE_A],
                  scheduler.blocks[ID_DEVICE_B],
                  scheduler.blocks[ID_DEVICE_A].task,
                  scheduler.blocks[ID_DEVICE_B].task];
        }
        var pair = twoHolds();
        pair[0].schedule();
        check(pair[0].holdCount === 2 && pair[0].currentId === ID_DEVICE_A &&
              pair[0].currentTcb === null,
              'Device B to A fast graph resume');
        check(pair[1].state === STATE_HELD && pair[2].state === STATE_HELD &&
              pair[1].queue === null && pair[2].queue === null,
              'two Device Active prefixes and holds');
        check(pair[3].v1.a1 === 91 && pair[3].v1.a2[0].code === 1091 &&
              pair[4].v1.a1 === 92 && pair[4].v1.a2[0].code === 1092,
              'two Device packet last owners');
        check(pair[2].link === pair[1] &&
              pair[1].link === pair[0].blocks[ID_HANDLER_B],
              'two Device canonical graph links');

        var cases = [nullCase, objectCase, selfCase, undefinedCase];
        for (var n = 0; n < cases.length; n++) {
          var scheduler = cases[n][0], current = cases[n][1], device = cases[n][2];
          check(scheduler.currentId === ID_DEVICE_A && scheduler.currentTcb === null,
                'current/currentId ' + n);
          check(scheduler.list === scheduler.blocks[ID_DEVICE_B] &&
                scheduler.blocks[ID_DEVICE_B].link === current &&
                current.link === scheduler.blocks[ID_HANDLER_B],
                'graph links ' + n);
          check(current.task === device && device.scheduler === scheduler,
                'task/scheduler owners ' + n);
        }
        'ok'
        
});

;__ce.end(undefined);
