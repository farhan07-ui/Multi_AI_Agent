import os
from langchain_groq import ChatGroq


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)

def writer_agent(state):

    analysis = state["analysis"]

    response = llm.invoke(
        f"""
        You are a professional writer.

        Create a final response based on:

        {analysis}
        """
    )

    return {
        "output": response.content
    }