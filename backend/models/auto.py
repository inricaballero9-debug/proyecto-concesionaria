from sqlalchemy import Column, Integer, String, Float, Boolean
from db.database import Base

class Auto(Base):
    __tablename__ = "autos"

    id = Column(Integer, primary_key=True, index=True)
    marca = Column(String(100))
    modelo = Column(String(100))
    anio = Column(Integer)
    precio = Column(Float)

    disponible = Column(Boolean, default=True)
