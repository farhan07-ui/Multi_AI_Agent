import os
from langchain_groq import ChatGroq


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)


def analyst_agent(state):

    research = state["research"]

    response = llm.invoke(
        f"""
        You are an analyst.

        Analyze this research:

        {research}

        Provide important insights.
        """
    )

    return {
        "analysis": response.content
    }