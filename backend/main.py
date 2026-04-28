from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Plant(BaseModel):
    power_kwp: float
    zone: str
    efficiency: float

irradiation = {
    "nord": 1000,
    "centro": 1200,
    "sud": 1400
}

@app.post("/simulate")
def simulate(plant: Plant):
    factor = irradiation.get(plant.zone.lower(), 1200)
    annual = plant.power_kwp * factor * plant.efficiency
    monthly = annual / 12
    return {
        "annual_kwh": annual,
        "monthly_kwh": monthly
    }
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Plant(BaseModel):
    power_kwp: float
    zone: str
    efficiency: float

@app.post("/simulate")
def simulate(plant: Plant):
    # esempio semplice di logica
    base_irradiation = {
        "Nord": 1000,
        "Centro": 1300,
        "Sud": 1600
    }.get(plant.zone, 1000)

    annual_kwh = plant.power_kwp * base_irradiation * plant.efficiency
    monthly_kwh = annual_kwh / 12

    return {
        "annual_kwh": annual_kwh,
        "monthly_kwh": monthly_kwh
    }
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Plant(BaseModel):
    power_kwp: float
    zone: str
    efficiency: float

@app.post("/simulate")
def simulate(plant: Plant):
    base_irradiation = {
        "Nord": 1000,
        "Centro": 1300,
        "Sud": 1600
    }.get(plant.zone, 1000)

    annual_kwh = plant.power_kwp * base_irradiation * plant.efficiency
    monthly_kwh = annual_kwh / 12

    return {
        "annual_kwh": annual_kwh,
        "monthly_kwh": monthly_kwh
    }
