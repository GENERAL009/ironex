import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from app.config import settings
from app.database import engine, Base
from app.routers import (
    auth, products, product_categories, team, services, gallery, testimonials,
    jobs, contacts, applications, media, site_settings, home_offer, about_mission, about_journey, about_values, processes, stats, benefits
)
from app.seeds.seed import seed_all

MEDIA_DIR = "/app/media"
os.makedirs(MEDIA_DIR, exist_ok=True)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic
    Base.metadata.create_all(bind=engine)
    try:
        seed_all()
    except Exception as e:
        print(f"Warning: seed skipped or failed: {e}")
    yield
    # Shutdown logic (none needed for now)

app = FastAPI(
    title="Ironex API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# Global Exception Handler for clean error responses
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error", "message": str(exc) if settings.APP_ENV == "development" else "Something went wrong"},
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers with a loop for cleaner code
ROUTERS = [
    auth.router, products.router, product_categories.router, team.router, services.router,
    gallery.router, testimonials.router, jobs.router,
    contacts.router, applications.router, media.router, site_settings.router,
    home_offer.router, about_mission.router, about_journey.router, about_values.router, processes.router, stats.router, benefits.router
]

for router in ROUTERS:
    app.include_router(router)

app.mount("/media", StaticFiles(directory=MEDIA_DIR), name="media")

@app.get("/")
def root():
    return {"status": "ok", "message": "Ironex API is running", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "healthy"}


