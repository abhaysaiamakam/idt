from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError

from app.api.routes.admin import router as admin_router
from app.api.routes.auth import router as auth_router
from app.api.routes.care_guidance import router as care_guidance_router
from app.api.routes.devices import router as devices_router
from app.api.routes.emergency import router as emergency_router
from app.api.routes.health import router as health_router
from app.api.routes.patients import router as patients_router
from app.api.routes.public_health import router as public_health_router
from app.api.routes.reports import router as reports_router
from app.api.routes.symptoms import router as symptoms_router
from app.api.routes.sync import router as sync_router
from app.api.routes.vitals import router as vitals_router
from app.api.routes.voice import router as voice_router
from app.core.config import settings
from app.core.logging import logger
from app.database.connection import init_db
from app.hardware.manager import get_sensor_manager


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    try:
        yield
    finally:
        await get_sensor_manager().shutdown()


app = FastAPI(
    title=settings.app_name,
    version="0.4.0",
    description="AarogyaPod local edge API for offline-first rural healthcare screening.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept", "Authorization", "X-Kiosk-Device-Key", "X-Kiosk-Session-Token"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_request: Request, exc: RequestValidationError):
    formatted_errors = [
        {
            "field": ".".join(str(part) for part in err.get("loc", []) if part != "body"),
            "message": err.get("msg", "Invalid input"),
        }
        for err in exc.errors()
    ]
    return JSONResponse(
        status_code=422,
        content={
            "status": "error",
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Request validation failed.",
                "details": formatted_errors,
            },
        },
    )


@app.exception_handler(HTTPException)
async def http_exception_handler(_request: Request, exc: HTTPException):
    code_map = {
        401: "UNAUTHORIZED",
        403: "FORBIDDEN",
        404: "NOT_FOUND",
        409: "CONFLICT",
        422: "VALIDATION_ERROR",
        503: "SERVICE_UNAVAILABLE",
    }
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "status": "error",
            "error": {
                "code": code_map.get(exc.status_code, "HTTP_ERROR"),
                "message": str(exc.detail),
            },
        },
    )


@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(_request: Request, _exc: SQLAlchemyError):
    logger.error("Unhandled SQLAlchemy database error occurred.")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "status": "error",
            "error": {
                "code": "DATABASE_ERROR",
                "message": "A local database error occurred. Please try again.",
            },
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(_request: Request, _exc: Exception):
    logger.error("Unhandled internal server error occurred.")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "status": "error",
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An unexpected server error occurred.",
            },
        },
    )


app.include_router(health_router)
app.include_router(patients_router)
app.include_router(auth_router)
app.include_router(sync_router)
app.include_router(admin_router)
app.include_router(vitals_router)
app.include_router(devices_router)
app.include_router(emergency_router)
app.include_router(symptoms_router)
app.include_router(reports_router)
app.include_router(care_guidance_router)
app.include_router(public_health_router)
app.include_router(voice_router)
