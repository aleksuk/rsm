class ApplicationError(Exception):
    def __init__(
        self, message: str, code: str, status: int, extra: dict | None = None
    ) -> None:
        super().__init__(message)
        self.code = code
        self.status = status
        self.message = message
        self.extra = extra or {}
