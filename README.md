The following dependencies required for project setup:
- pyenv
- nvm
- redis

Install dependencies:

```sh
pip install .
pip install .[dev]
pre-commit install --install-hooks
```

Run dev server:

```sh
python manage.py runserver
```

Start Celery worker (in a separate terminal, requires Redis)

```sh
celery -A config worker --loglevel=info
```

Start Celery beat scheduler (in a separate terminal)

```sh
celery -A config beat --loglevel=info
```

Check workers:
```sh
python manage.py shell -c "from core.tasks import debug_task; print(debug_task.delay().get(timeout=5))"
```
