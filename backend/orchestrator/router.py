from pydantic import BaseModel

class RouteRequest(BaseModel):
    prompt: str

class RouteResponse(BaseModel):
    selected_agent: str
    confidence: float
    reasoning: str

def route_prompt(request: RouteRequest) -> RouteResponse:
    prompt_lower = request.prompt.lower()
    
    # Phase 1: Simple keyword-based routing logic (Will be upgraded to LLM routing later)
    if any(keyword in prompt_lower for keyword in ["excel", "csv", "analyze", "chart", "data", "pandas"]):
        return RouteResponse(
            selected_agent="Data Agent",
            confidence=0.96,
            reasoning="Excel/Data keywords detected. Routing to Data Agent."
        )
    elif any(keyword in prompt_lower for keyword in ["pdf", "document", "read"]):
        return RouteResponse(
            selected_agent="PDF Agent",
            confidence=0.92,
            reasoning="Document keywords detected. Routing to PDF Agent."
        )
    elif any(keyword in prompt_lower for keyword in ["code", "bug", "python", "react", "error"]):
        return RouteResponse(
            selected_agent="Coding Agent",
            confidence=0.95,
            reasoning="Programming keywords detected. Routing to Coding Agent."
        )
    elif any(keyword in prompt_lower for keyword in ["study", "explain", "flashcard", "learn", "quiz"]):
        return RouteResponse(
            selected_agent="Study Agent",
            confidence=0.88,
            reasoning="Learning keywords detected. Routing to Study Agent."
        )
    elif any(keyword in prompt_lower for keyword in ["search", "research", "find", "latest"]):
        return RouteResponse(
            selected_agent="Research Agent",
            confidence=0.90,
            reasoning="Search keywords detected. Routing to Research Agent."
        )
    elif any(keyword in prompt_lower for keyword in ["write", "email", "report", "essay", "draft"]):
        return RouteResponse(
            selected_agent="Writing Agent",
            confidence=0.89,
            reasoning="Writing keywords detected. Routing to Writing Agent."
        )
    elif any(keyword in prompt_lower for keyword in ["resume", "interview", "ats", "career", "job"]):
        return RouteResponse(
            selected_agent="Career Agent",
            confidence=0.94,
            reasoning="Career prep keywords detected. Routing to Career Agent."
        )
    else:
        # Default fallback
        return RouteResponse(
            selected_agent="Research Agent",
            confidence=0.60,
            reasoning="No specific domain detected. Defaulting to general Research Agent."
        )
