from sqlalchemy import Column, Integer, Float, ForeignKey
from db.database import Base

class Venta(Base):
    __tablename__ = "ventas"

    id = Column(Integer, primary_key=True, index=True)

    cliente_id = Column(Integer, ForeignKey("clientes.id"))
    auto_id = Column(Integer, ForeignKey("autos.id"))

    precio = Column(Float)
