from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

from db.database import SessionLocal
from models.auto import Auto

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoginData(BaseModel):
    user: str
    passw: str

class AutoSchema(BaseModel):
    id: int | None = None
    marca: str
    modelo: str
    anio: int
    precio: float
    disponible: bool | None = True

    class Config:
        orm_mode = True


@app.post("/login")
def login(data: LoginData):
    if data.user == "admin" and data.passw == "123":
        return {"ok": True}
    return {"ok": False}


@app.get("/autos", response_model=List[AutoSchema])
def get_autos():
    db = SessionLocal()
    autos = db.query(Auto).all()
    db.close()
    return autos


@app.post("/autos", response_model=AutoSchema)
def create_auto(auto: AutoSchema):
    db = SessionLocal()

    nuevo = Auto(
        marca=auto.marca,
        modelo=auto.modelo,
        anio=auto.anio,
        precio=auto.precio,
        disponible=True
    )

    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    db.close()

    return nuevo


@app.delete("/autos/{id}")
def delete_auto(id: int):
    db = SessionLocal()

    auto = db.query(Auto).filter(Auto.id == id).first()

    if not auto:
        db.close()
        raise HTTPException(status_code=404)

    db.delete(auto)
    db.commit()
    db.close()

    return {"ok": True}


@app.put("/autos/{id}", response_model=AutoSchema)
def update_auto(id: int, data: AutoSchema):
    db = SessionLocal()

    auto = db.query(Auto).filter(Auto.id == id).first()

    if not auto:
        db.close()
        raise HTTPException(status_code=404)

    auto.marca = data.marca
    auto.modelo = data.modelo
    auto.anio = data.anio
    auto.precio = data.precio

    db.commit()
    db.refresh(auto)
    db.close()

    return auto
