import os
from langchain_groq import ChatGroq


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)
def researcher_agent(state):

    query = state["input"]

    response = llm.invoke(
        f"""
        You are a research agent.

        Research this topic:

        {query}

        Give detailed and useful information.
        """
    )

    return {
        "research": response.content
    }