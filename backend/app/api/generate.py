from fastapi import APIRouter
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

router = APIRouter()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

@router.post("/generate")
async def generate_script(data: dict):

    topic = data.get("topic")

    prompt = f"""
    Create a short viral Instagram reel script about: {topic}

    Give output in this format:

    🔥 Hook:
    Write 1 catchy hook line.

    📌 Main Content:
    Write 3 short useful lines related to the topic.

    👉 CTA:
    Write 1 engaging call to action.

    #️⃣ Hashtags:
    Give 5 relevant hashtags.

    Keep response practical, topic-specific and engaging.
    """

    try:

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        return {
            "script": response.choices[0].message.content
        }

    except Exception as e:
        return {
            "script": f"Error: {str(e)}"
        }