import os
from langchain_groq import ChatGroq


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)


def reviewer_agent(state):

    output = state["output"]

    response = llm.invoke(
        f"""
        You are a reviewer.

        Improve this answer:

        {output}

        Return the final polished version.
        """
    )

    return {
        "final": response.content
    }