ARG BASE=jsz-zig15
FROM $BASE

RUN apt-get update && \
    apt-get install -y gnupg python3-pip ninja-build meson cmake pkg-config uuid-dev libssl-dev libsodium-dev libz-dev nodejs npm

WORKDIR /src/llhttp
RUN export CFLAGS="-Os -flto" \
    && git clone --depth 1 --branch release/v9.2.1 https://github.com/nodejs/llhttp.git . \
    && cmake -B build -DCMAKE_INSTALL_PREFIX=/usr/local -DBUILD_SHARED_LIBS=OFF -DBUILD_STATIC_LIBS=ON -DCMAKE_BUILD_TYPE=MinSizeRel \
    && cmake --build build \
    && cmake --install build

WORKDIR /src/uv
RUN export CFLAGS="-Os -flto" \
    && git clone --depth 1 --branch v1.51.0 https://github.com/libuv/libuv.git . \
    && cmake -B build -DCMAKE_INSTALL_PREFIX=/usr/local -DBUILD_TESTING=OFF -DLIBUV_BUILD_SHARED=OFF -DCMAKE_BUILD_TYPE=MinSizeRel \
    && cmake --build build \
    && cmake --install build

WORKDIR /src/ant
ARG REPO=https://github.com/theMackabu/ant.git
RUN git clone --depth=1 "$REPO" .

ARG REV=master
RUN git fetch --depth=1 origin "$REV" && git checkout FETCH_HEAD && git rev-parse HEAD

RUN mkdir -p /opt/node && curl -fsSL https://nodejs.org/dist/latest-v24.x/ | grep -oE "node-v24[0-9.]+-linux-x64.tar.xz" | head -1 | xargs -I{} curl -fsSL https://nodejs.org/dist/latest-v24.x/{} | tar xJ --strip-components=1 -C /opt/node
ENV PATH=/opt/node/bin:$PATH

RUN VER=22 && curl -fsSL https://apt.llvm.org/llvm-snapshot.gpg.key -o /etc/apt/trusted.gpg.d/apt.llvm.org.asc && echo "deb http://apt.llvm.org/trixie/ llvm-toolchain-trixie-$VER main" > /etc/apt/sources.list.d/llvm.list && apt-get update && apt-get install -y clang-$VER lld-$VER llvm-$VER
ENV CC=clang-22 CXX=clang++-22 PATH=/usr/lib/llvm-22/bin:$PATH

RUN npm ci --prefix src/tools

RUN export PKG_CONFIG_PATH="/usr/local/lib/pkgconfig:$PKG_CONFIG_PATH" \
    && export CMAKE_PREFIX_PATH="/usr/local:$CMAKE_PREFIX_PATH" \
    && meson setup build -Dpgo=disabled -Db_lto=true --buildtype=release \
    && meson compile -C build

COPY build/dist.py ./
RUN ./dist.py /dist/ant --binary=/src/ant/build/ant
