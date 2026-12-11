#!/usr/bin/env bash
# Connect to the instance via SSM Session Manager.
# Usage:
#   scripts/ssm.sh                          # shell
#   scripts/ssm.sh port <port> [local-port] # forward localhost:<local-port> (default = <port>) -> instance:<port>
set -euo pipefail

id=$(aws cloudformation describe-stacks --stack-name SimpleG4dn \
  --query "Stacks[0].Outputs[?OutputKey=='InstanceId'].OutputValue" --output text)

case "${1:-shell}" in
  shell) exec aws ssm start-session --target "$id" ;;
  port)
    p="${2:?usage: $0 port <port> [local-port]}"
    exec aws ssm start-session --target "$id" --document-name AWS-StartPortForwardingSession \
      --parameters "{\"portNumber\":[\"$p\"],\"localPortNumber\":[\"${3:-$p}\"]}" ;;
  *) echo "usage: $0 [shell | port <port> [local-port]]" >&2; exit 1 ;;
esac
