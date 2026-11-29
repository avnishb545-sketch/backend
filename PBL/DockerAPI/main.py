import logging
import time
from typing import Dict
from fastapi import FastAPI, HTTPException, Request
from pydantic import BaseModel, Field

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("dockerapi")

app = FastAPI(
    title="Student Management API (PBL DockerAPI)",
    description="Containerized FastAPI service by Avnish Bhatt (SAP ID: 590016871)",
    version="1.0.0",
)


class StudentCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    sap_id: str = Field(..., min_length=3, max_length=20)
    branch: str = Field(default="CSE", min_length=2, max_length=20)


class StudentRecord(StudentCreate):
    id: int


students_db: Dict[int, StudentRecord] = {
    1: StudentRecord(id=1, name="Avnish Bhatt", sap_id="590016871", branch="CSE")
}
next_student_id = 2


@app.middleware("http")
async def log_requests(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    elapsed_ms = (time.perf_counter() - start) * 1000
    logger.info("%s %s -> %s (%.2fms)", request.method, request.url.path, response.status_code, elapsed_ms)
    return response


@app.get("/")
def root():
    return {"service": "DockerAPI", "student": "Avnish Bhatt", "sap_id": "590016871"}


@app.get("/health")
def health():
    return {"status": "healthy", "students_count": len(students_db)}


@app.get("/students")
def list_students():
    return list(students_db.values())


@app.get("/students/{student_id}")
def get_student(student_id: int):
    student = students_db.get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student


@app.post("/students", status_code=201)
def create_student(payload: StudentCreate):
    global next_student_id
    record = StudentRecord(id=next_student_id, **payload.model_dump())
    students_db[next_student_id] = record
    next_student_id += 1
    return record


@app.put("/students/{student_id}")
def update_student(student_id: int, payload: StudentCreate):
    if student_id not in students_db:
        raise HTTPException(status_code=404, detail="Student not found")
    updated = StudentRecord(id=student_id, **payload.model_dump())
    students_db[student_id] = updated
    return updated


@app.delete("/students/{student_id}")
def delete_student(student_id: int):
    if student_id not in students_db:
        raise HTTPException(status_code=404, detail="Student not found")
    removed = students_db.pop(student_id)
    return {"deleted": removed}
