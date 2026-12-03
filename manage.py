#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys


def main():
    """Run administrative tasks."""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
    # Прототип запускают через runserver и при DEBUG=False (например, для показа
    # по временной ссылке). В этом режиме Django без --insecure не отдаёт CSS,
    # JavaScript и картинки. Включаем их только для команды локального сервера.
    # Явный --nostatic по-прежнему позволяет отключить раздачу этих файлов.
    if len(sys.argv) > 1 and sys.argv[1] == 'runserver':
        if '--insecure' not in sys.argv and '--nostatic' not in sys.argv:
            sys.argv.append('--insecure')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == '__main__':
    main()
