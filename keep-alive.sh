#!/bin/bash
# Auto-restart dev server
while true; do
  cd /home/z/my-project
  rm -rf .next
  npx next dev -p 3000 2>>/home/z/my-project/dev.log
  echo "Server died, restarting in 3s..." >> /home/z/my-project/dev.log
  sleep 3
done