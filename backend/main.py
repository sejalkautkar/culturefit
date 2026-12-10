"""FastAPI backend for CultureFit (Culture Circle FIT LAB)."""

from __future__ import annotations

import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from catalog import CATALOG, EDITORIAL_LOOKS, PINTEREST_PRESETS
from styler import generate_looks, remix_look

load_dotenv()

app = FastAPI(title="CultureFit API", version="1.0.0")

default_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
extra_origins = [
    o.strip().rstrip("/")
    for o in os.getenv("ALLOWED_ORIGINS", "").split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(default_origins + extra_origins)),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class GenerateRequest(BaseModel):
    gender: str = Field(default="men", pattern="^(men|women)$")
    budget: int = Field(default=35000, ge=5000, le=200000)
    prompt: str = ""
    inspo_label: str | None = None
    inspo_tags: list[str] | None = None


class RemixRequest(BaseModel):
    gender: str = Field(default="men", pattern="^(men|women)$")
    piece_ids: dict[str, str]
    locked_slots: dict[str, bool]
    nudge: str = ""


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "culturefit-api"}


@app.get("/api/catalog")
def get_catalog():
    return {
        "catalog": CATALOG,
        "editorial_looks": EDITORIAL_LOOKS,
        "pinterest_presets": PINTEREST_PRESETS,
    }


@app.post("/api/style/generate")
def api_generate_looks(req: GenerateRequest):
    if req.gender not in CATALOG:
        raise HTTPException(status_code=400, detail="Invalid gender")
    looks, source = generate_looks(
        gender=req.gender,
        budget=req.budget,
        prompt=req.prompt,
        inspo_label=req.inspo_label,
        inspo_tags=req.inspo_tags,
    )
    return {"looks": looks, "source": source}


@app.post("/api/style/remix")
def api_remix_look(req: RemixRequest):
    if req.gender not in CATALOG:
        raise HTTPException(status_code=400, detail="Invalid gender")
    pieces, changed_count, source = remix_look(
        gender=req.gender,
        current_piece_ids=req.piece_ids,
        locked_slots=req.locked_slots,
        nudge=req.nudge,
    )
    return {"pieces": pieces, "changed_count": changed_count, "source": source}
