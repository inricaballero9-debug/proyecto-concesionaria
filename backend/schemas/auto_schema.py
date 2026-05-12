from pydantic import BaseModel

class AutoBase(BaseModel):
    marca: str
    modelo: str
    anio: int
    precio: float
    disponible: bool = True

class AutoCreate(AutoBase):
    pass

class AutoResponse(AutoBase):
    id: int

    class Config:
        from_attributes = True
