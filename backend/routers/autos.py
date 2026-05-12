from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from db.database import SessionLocal
from models.auto import Auto
from schemas.auto_schema import AutoCreate, AutoResponse

router = APIRouter()

# conexión DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# LISTAR AUTOS
@router.get("/autos", response_model=list[AutoResponse])
def listar_autos(db: Session = Depends(get_db)):
    autos = db.query(Auto).all()
    return autos

# CREAR AUTO
@router.post("/autos", response_model=AutoResponse)
def crear_auto(auto: AutoCreate, db: Session = Depends(get_db)):

    nuevo_auto = Auto(
        marca=auto.marca,
        modelo=auto.modelo,
        anio=auto.anio,
        precio=auto.precio
    )

    db.add(nuevo_auto)
    db.commit()
    db.refresh(nuevo_auto)

    return nuevo_auto
# ELIMINAR AUTO
@router.delete("/autos/{auto_id}")
def eliminar_auto(auto_id: int, db: Session = Depends(get_db)):

    auto = db.query(Auto).filter(Auto.id == auto_id).first()

    if not auto:
        return {"error": "Auto no encontrado"}

    db.delete(auto)
    db.commit()

    return {"message": "Auto eliminado correctamente"}

# OBTENER AUTO POR ID
@router.get("/autos/{auto_id}", response_model=AutoResponse)
def obtener_auto(auto_id: int, db: Session = Depends(get_db)):

    auto = db.query(Auto).filter(Auto.id == auto_id).first()

    if not auto:
        return {"error": "Auto no encontrado"}

    return auto

# ACTUALIZAR AUTO
@router.put("/autos/{auto_id}", response_model=AutoResponse)
def actualizar_auto(
    auto_id: int,
    auto_data: AutoCreate,
    db: Session = Depends(get_db)
):

    auto = db.query(Auto).filter(Auto.id == auto_id).first()

    if not auto:
        return {"error": "Auto no encontrado"}

    auto.marca = auto_data.marca
    auto.modelo = auto_data.modelo
    auto.anio = auto_data.anio
    auto.precio = auto_data.precio

    db.commit()
    db.refresh(auto)

    return auto
