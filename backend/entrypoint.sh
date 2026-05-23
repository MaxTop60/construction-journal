#!/bin/sh

echo "Waiting for PostgreSQL to be ready..."
sleep 5

echo "Running migrations..."
python manage.py makemigrations
python manage.py migrate

echo "Loading initial data..."
python manage.py loaddata journal/fixtures/initial_data.json

echo "Starting server..."
exec gunicorn core.wsgi:application --bind 0.0.0.0:8000