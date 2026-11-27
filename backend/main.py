from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from orchestrator.router import route_prompt, RouteRequest, RouteResponse

app = FastAPI(title="UniAgent AI Backend", version="1.0.0")

# Add CORS so our Next.js frontend can communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "UniAgent AI Backend is running."}

@app.post("/api/route", response_model=RouteResponse)
def route_user_prompt(request: RouteRequest):
    """
    Receives a user prompt and routes it to the appropriate specialized agent.
    """
    response = route_prompt(request)
    return response
