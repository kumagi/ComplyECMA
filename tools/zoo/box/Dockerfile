# For the two engines that need more than themselves to run: EchoJS compiles every test
# with LLVM and clang, Wine needs its own tree and server. Started by in.sh.
FROM docker.io/library/debian:testing
RUN apt-get update -y && apt-get install -y --no-install-recommends \
      clang-22 llvm-22 lld-22 libuv1-dev libunwind-dev libc6-dev libstdc++-14-dev curl ca-certificates \
      wine wine64 procps file time
# EchoJS's own release (bootstrapping it takes an older EchoJS)
RUN curl -fsSL https://github.com/toshok/echojs/releases/download/v0.3.0/echojs-0.3.0-x86_64-linux.tar.gz | tar xz -C /opt && ln -s /opt/echojs-*/ /opt/echojs
ENV PATH=/usr/lib/llvm-22/bin:$PATH
CMD ["sleep", "infinity"]
