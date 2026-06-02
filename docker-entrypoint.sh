#!/bin/sh
set -e

echo "Running Prisma migrations..."
npx prisma migrate deploy

echo "Running seed..."
npx prisma db seed || echo "Seed already done or skipped"

echo "Starting app..."
exec node server.js
