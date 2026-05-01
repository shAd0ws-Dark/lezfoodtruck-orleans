#!/bin/bash
while true; do
  if ! curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q "200"; then
    echo "$(date): Server down, restarting..." >> /home/z/my-project/keepalive.log
    cd /home/z/my-project
    pkill -f "next dev" 2>/dev/null
    pkill -f "node.*next" 2>/dev/null
    sleep 2
    rm -f dev.log
    nohup bun run dev > dev.log 2>&1 &
    sleep 6
    echo "$(date): Server restarted" >> /home/z/my-project/keepalive.log
  fi
  sleep 15
done
