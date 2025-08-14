from langchain_groq import ChatGroq
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain.chains import create_history_aware_retriever, create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain
from typing import List
from langchain_core.documents import Document
import os
from chroma_utils import vectorstore
from dotenv import load_dotenv
load_dotenv()

retriever = vectorstore.as_retriever(search_kwargs={"k": 2})

output_parser = StrOutputParser()


system_prompt = (


    "You are given a conversation history and a user question. "
    "Your task is to determine whether the question is a standalone query "
    "or if it is a follow-up that depends on previous messages.\n\n"

    "If it is a follow-up, rewrite it into a standalone version by resolving references "
    "from the chat history (like 'it', 'they', 'that', etc.) and including only the necessary context. "
    "Do NOT repeat or merge previous questions.\n\n"

    "If the question is already STANDALONE and UNDERSTANDABLE without any prior context, return it EXACTLY as it is.\n\n"

    "Your output must be ONLY the final, standalone question — with no quotes, no explanations, and no extra text."


)
context_prompt=ChatPromptTemplate.from_messages(
    [
        ("system",system_prompt),
        MessagesPlaceholder("chat_history"),
        ("human","{input}") # Changed from {query} to {input}
    ]
)

qa_prompt=ChatPromptTemplate.from_messages(
    [
        ("system",
        "You are a helpful AI assissant chatbot , use the following context to answer the user's question."
        "Answer the user's question STRICTLY based only on the provided context."
        "If you DONT'T know the answer, just say 'Not sufficient information to answer the question'. Do not try to make up an answer."
        "Give a concise answer in strictly 2 sentences only, no filler."
        "After answering, always ask: 'Would you like to know more?'"
        
        ),
        ("system","Context:{context}"),
        MessagesPlaceholder("chat_history"),
        ("human","{input}") # Changed from {question} to {input}
    ]
)
more_info_prompt = ChatPromptTemplate.from_messages(
        [
            ("system", 
             "You are a helpful AI assistant. "
             "The user has asked for more details. Expand your PREVIOUS answer in detail STRICTLY from the context provided. "
             "Give a detailed answer in 5-6 sentences only, no filler."
             
             ),
            ("system", "Context: {context}"),
            MessagesPlaceholder("chat_history"),
            ("human", "{input}")
        ]
)

def get_rag_chain(model="llama-3.1-8b-instant",mode="concise"):
    llm = ChatGroq(
        model=model,
        temperature=0.2,
        api_key=os.getenv("GROQ_API_KEY")
        )
    if mode=="concise":
        prompt=qa_prompt
    else:
        prompt=more_info_prompt
    history_aware_retriever = create_history_aware_retriever(llm, retriever, context_prompt)
    question_answer_chain = create_stuff_documents_chain(llm, prompt)
    rag_chain = create_retrieval_chain(history_aware_retriever, question_answer_chain)    
    return rag_chain
