#!/bin/bash
# Build, start the site on 127.0.0.1:5300, run the given command, then stop the site.
cd "$(dirname "$0")/../MTechBS" || exit 1
fuser -k 5300/tcp >/dev/null 2>&1
dotnet build -nologo --source /tmp/emptyfeed 2>&1 | grep -E " error |Build succeeded" | sort -u
ASPNETCORE_URLS=http://127.0.0.1:5300 ASPNETCORE_ENVIRONMENT=Development dotnet bin/Debug/net8.0/MTechBS.dll >/tmp/mt.log 2>&1 &
PID=$!
for i in $(seq 1 30); do curl -s -o /dev/null http://127.0.0.1:5300/ && break; sleep 0.5; done
shift 0; bash -c "$*"
kill $PID 2>/dev/null; wait $PID 2>/dev/null
