/*---
description: lumen tests::jit_scheduler_graph_active_device_packet_fallback_parity_case
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function oneHold(kind, code) {
          var scheduler = new Scheduler();
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          var packet = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
          packet.a1 = code;
          if (kind === 1) packet.link = new Packet(null, ID_DEVICE_B, KIND_DEVICE);
          if (kind === 2) packet.link = packet;
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, packet);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
          for (var id = 0; id < NUMBER_OF_IDS; id++) {
            if (id !== ID_DEVICE_A) scheduler.blocks[id].state = STATE_HELD;
          }
          scheduler.schedule();
          var current = scheduler.blocks[ID_DEVICE_A], device = current.task;
          return [scheduler.holdCount, current.state, current.queue === null,
                  device.v1.a1, device.v1.link === current.queue,
                  kind === 2 ? device.v1.link === device.v1 : true,
                  scheduler.currentId, scheduler.currentTcb === null,
                  current.link === scheduler.blocks[ID_HANDLER_B]].join('|');
        }
        oneHold(0, 81) + ';' + oneHold(1, 82) + ';' + oneHold(2, 83)
        
});

;__ce.end(undefined);
