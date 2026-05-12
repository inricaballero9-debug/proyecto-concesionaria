from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from db.database import SessionLocal
from models.venta import Venta
from models.auto import Auto
from schemas.venta_schema import VentaCreate, VentaResponse

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# LISTAR VENTAS
@router.get("/ventas", response_model=list[VentaResponse])
def listar_ventas(db: Session = Depends(get_db)):
    return db.query(Venta).all()

# CREAR VENTA
@router.post("/ventas", response_model=VentaResponse)
def crear_venta(venta: VentaCreate, db: Session = Depends(get_db)):

    auto = db.query(Auto).filter(
        Auto.id == venta.auto_id
    ).first()

    if not auto:
        return {"error": "Auto no existe"}

    if not auto.disponible:
        return {"error": "Auto ya vendido"}

    nueva_venta = Venta(
        cliente_id=venta.cliente_id,
        auto_id=venta.auto_id,
        precio=venta.precio
    )

    db.add(nueva_venta)

    auto.disponible = False

    db.commit()
    db.refresh(nueva_venta)

    return nueva_venta
