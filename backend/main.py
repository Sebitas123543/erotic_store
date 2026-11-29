import json
import os
import secrets
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "Admin0101")
ADMIN_SECRET_TOKEN = os.getenv("ADMIN_SECRET_TOKEN", "dev-secret-token-change-me")
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "*").split(",")
    if origin.strip()
]

DATA_FILE = Path(__file__).resolve().parent / "store_data.json"

DEFAULT_STORE_DATA: Dict[str, Any] = {
    "out_of_stock": [],
    "season": {
        "categoryLabel": "",
        "items": [],
    },
    "orders": [],
}


def load_store_data() -> Dict[str, Any]:
    if not DATA_FILE.exists():
        save_store_data(DEFAULT_STORE_DATA)
        return json.loads(json.dumps(DEFAULT_STORE_DATA))
    with DATA_FILE.open("r", encoding="utf-8") as f:
        data = json.load(f)
    data.setdefault("out_of_stock", [])
    data.setdefault("season", {"categoryLabel": "", "items": []})
    data["season"].setdefault("categoryLabel", "")
    data["season"].setdefault("items", [])
    data.setdefault("orders", [])
    return data


def save_store_data(data: Dict[str, Any]) -> None:
    with DATA_FILE.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def verify_admin_token(authorization: Optional[str]) -> None:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Falta el token de autenticación.")
    token = authorization.replace("Bearer ", "", 1).strip()
    if not secrets.compare_digest(token, ADMIN_SECRET_TOKEN):
        raise HTTPException(status_code=403, detail="Token inválido o expirado.")


class LoginRequest(BaseModel):
    password: str = Field(..., min_length=1, max_length=128)


class StockUpdateRequest(BaseModel):
    ref: str = Field(..., min_length=1, max_length=50)
    outOfStock: bool


class SeasonItem(BaseModel):
    ref: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=120)
    desc: str = Field(..., min_length=1, max_length=300)
    price: str = Field(..., min_length=1, max_length=40)
    img: str = Field(default="", max_length=500)
    tag: str = Field(default="", max_length=40)


class SeasonCatalogRequest(BaseModel):
    categoryLabel: str = Field(default="", max_length=60)
    items: List[SeasonItem] = Field(default_factory=list)


class OrderItem(BaseModel):
    ref: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=140)
    qty: int = Field(..., ge=1, le=999)
    unitPrice: int = Field(..., ge=0)


class OrderCreateRequest(BaseModel):
    items: List[OrderItem] = Field(..., min_length=1)
    delivery: str = Field(default="Envío nacional discreto", max_length=120)
    note: str = Field(default="", max_length=300)
    subtotal: int = Field(..., ge=0)


app = FastAPI(title="Erotic Lencería API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS if ALLOWED_ORIGINS else ["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/api/health")
def health_check() -> Dict[str, str]:
    return {"status": "ok"}


@app.get("/api/catalog-state")
def get_catalog_state() -> Dict[str, Any]:
    data = load_store_data()
    return {
        "outOfStock": data["out_of_stock"],
        "season": data["season"],
    }


@app.post("/api/admin/login")
def admin_login(payload: LoginRequest) -> Dict[str, str]:
    if not secrets.compare_digest(payload.password, ADMIN_PASSWORD):
        raise HTTPException(status_code=401, detail="Contraseña incorrecta.")
    return {"token": ADMIN_SECRET_TOKEN}


@app.post("/api/admin/stock")
def update_stock(
    payload: StockUpdateRequest,
    authorization: Optional[str] = Header(default=None),
) -> Dict[str, Any]:
    verify_admin_token(authorization)
    data = load_store_data()
    ref = payload.ref.strip()
    stock_set = set(data["out_of_stock"])

    if payload.outOfStock:
        stock_set.add(ref)
    else:
        stock_set.discard(ref)

    data["out_of_stock"] = sorted(stock_set)
    save_store_data(data)
    return {"outOfStock": data["out_of_stock"]}


@app.put("/api/admin/season")
def update_season(
    payload: SeasonCatalogRequest,
    authorization: Optional[str] = Header(default=None),
) -> Dict[str, Any]:
    verify_admin_token(authorization)
    data = load_store_data()
    clean_label = payload.categoryLabel.strip()
    data["season"] = {
        "categoryLabel": clean_label,
        "items": [item.model_dump() for item in payload.items] if clean_label else [],
    }
    save_store_data(data)
    return {"season": data["season"]}


@app.post("/api/orders")
def create_order(payload: OrderCreateRequest) -> Dict[str, Any]:
    data = load_store_data()
    order_record = {
        "id": f"ORD-{len(data['orders']) + 1:04d}",
        "createdAt": datetime.now(timezone.utc).isoformat(),
        **payload.model_dump(),
    }
    data["orders"].append(order_record)
    save_store_data(data)
    return {"ok": True, "orderId": order_record["id"]}