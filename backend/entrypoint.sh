python manage.py migrate
python manage.py loaddata journal/fixtures/initial_data.json

exec gunicorn core.wsgi:application --bind 0.0.0.0:8000