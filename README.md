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

Run type checks with mypy (configuration lives in `pyproject.toml`):

```sh
mypy .
```

To check a specific package or module:

```sh
mypy core
```

Format code with black and sort imports with isort (both configured in `pyproject.toml`):

```sh
black .
isort .
```

To check formatting without modifying files (e.g. in CI):

```sh
black --check .
isort --check-only .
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
