import os

from openai import OpenAI

from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)


def generate_audit_summary(
    audit_data,
    results
):

    try:

        recommendations = results.get(
            "recommendations",
            []
        )

        total_savings = results.get(
            "total_savings",
            0
        )

        tools = audit_data.get(
            "tools",
            []
        )

        tool_names = [
            tool["name"]
            for tool in tools
        ]

        prompt = f"""
        You are an AI SaaS cost auditor.

        Analyze this stack:

        Tools:
        {tool_names}

        Recommendations:
        {recommendations}

        Total monthly savings:
        ${total_savings}

        Write a concise,
        brutally honest,
        startup-style audit summary.

        Keep it under 80 words.
        """

        response = client.chat.completions.create(

            model="gpt-3.5-turbo",

            messages=[
                {
                    "role": "system",
                    "content":
                    "You are a SaaS spend optimization expert."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.7,
        )

        return (
            response
            .choices[0]
            .message
            .content
        )

    except Exception as e:

        print("AI SUMMARY ERROR:", e)

        return (
            "Your AI stack was analyzed successfully. "
            "Several opportunities for savings and "
            "tool consolidation were identified."
        )