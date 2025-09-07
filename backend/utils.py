from langchain.agents import initialize_agent, AgentType
from langchain.memory import ConversationBufferMemory
from langchain_ollama import ChatOllama
from langchain.tools import Tool
from langchain_community.tools import DuckDuckGoSearchRun

llm = ChatOllama(model="llama3")

def calculator(expression: str) -> str:
    try:
        return str(eval(expression))
    except Exception:
        return "Invalid expression."

def run_agent(message: str) -> str:

    duckduckgo_search = DuckDuckGoSearchRun()

    tools = [
        Tool(
            name="Calculator",
            func=calculator,
            description="Useful for arithmetic calculations."
        ),
         
        Tool(
            name="DuckDuckGo Search",
            func=duckduckgo_search.run,
            description="Useful for searching the internet for up-to-date information."
        )
]

    memory = ConversationBufferMemory(memory_key="chat_history", return_messages=True)

    agent = initialize_agent(
        tools,
        llm,
        agent=AgentType.CONVERSATIONAL_REACT_DESCRIPTION,
        memory=memory,
        verbose=True
    )

    return agent.run(message)

# def run_agent(message: str) -> str:
#     """
#     Simple mock response for testing frontend-backend communication.
#     Replace this with the actual AI agent implementation when ready.
#     """
#     # Simple echo response for testing
#     return f"Backend received your message: '{message}'. This is a test response to verify the frontend-backend communication is working!"