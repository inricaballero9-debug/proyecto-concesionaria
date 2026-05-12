from pydantic import BaseModel

class VentaCreate(BaseModel):
    cliente_id: int
    auto_id: int
    precio: float

class VentaResponse(VentaCreate):
    id: int

    class Config:
        from_attributes = True
