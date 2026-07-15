from dotenv import load_dotenv
load_dotenv()

from typing import TypedDict
from langgraph.graph import StateGraph, END

from agents.researcher import researcher_agent
from agents.analyst import analyst_agent
from agents.writer import writer_agent
from agents.reviewer import reviewer_agent


class AgentState(TypedDict, total=False):
    input: str
    research: str
    analysis: str
    output: str
    final: str


workflow = StateGraph(AgentState)

workflow.add_node("researcher", researcher_agent)
workflow.add_node("analyst", analyst_agent)
workflow.add_node("writer", writer_agent)
workflow.add_node("reviewer", reviewer_agent)

workflow.set_entry_point("researcher")

workflow.add_edge("researcher", "analyst")
workflow.add_edge("analyst", "writer")
workflow.add_edge("writer", "reviewer")
workflow.add_edge("reviewer", END)

graph = workflow.compile()

def run_agents(query):
    result = graph.invoke({
        "input": query
    })

    return {
        "research": result.get("research", ""),
        "analysis": result.get("analysis", ""),
        "output": result.get("output", ""),
        "final": result.get("final", "")
    }