#!/bin/sh

{
  echo "window.ENTRA_TENANT_ID = \"${ENTRA_TENANT_ID}\";" ;
  echo "window.ENTRA_CLIENT_ID = \"${ENTRA_CLIENT_ID}\";"
} >> /usr/share/nginx/html/env.js

exec "$@"