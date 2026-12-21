# Copy to hosts.local.sh and fill in your own machines (names from ~/.ssh/config).
# They need ssh, rsync, git and python3; see README.md for what the build host needs.
BUILD_HOST=builder
RUN_HOST=fast
SUITE_HOST=fast
MEASURE_HOSTS="fast builder"
DEPLOY_TARGET=web:/var/www/comply-ecma/
