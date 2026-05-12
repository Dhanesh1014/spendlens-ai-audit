from .pricing_data import PRICING


def run_audit(audit_data):

    tools = audit_data.get("tools", [])

    recommendations = []

    total_savings = 0

    for tool in tools:

        name = tool.get("name")
        plan = tool.get("plan")
        seats = int(tool.get("seats", 1))
        spend = float(tool.get("spend", 0))

        # ===============================
        # CURSOR LOGIC
        # ===============================

        if name == "Cursor":

            if plan == "Teams" and seats <= 2:

                recommended_cost = seats * 20

                savings = spend - recommended_cost

                if savings > 0:

                    recommendations.append({
                        "tool": "Cursor",
                        "message": "Switch from Teams to Pro.",
                        "savings": round(savings, 2),
                    })

                    total_savings += savings

        # ===============================
        # CLAUDE LOGIC
        # ===============================

        if name == "Claude":

            if plan == "Team Premium" and seats <= 3:

                recommended_cost = seats * 20

                savings = spend - recommended_cost

                if savings > 0:

                    recommendations.append({
                        "tool": "Claude",
                        "message": "Downgrade Premium seats to Standard.",
                        "savings": round(savings, 2),
                    })

                    total_savings += savings

        # ===============================
        # CHATGPT LOGIC
        # ===============================

        if name == "ChatGPT":

            if plan == "Pro" and seats <= 2:

                recommended_cost = seats * 24

                savings = spend - recommended_cost

                if savings > 0:

                    recommendations.append({
                        "tool": "ChatGPT",
                        "message": "Use Plus instead of Pro.",
                        "savings": round(savings, 2),
                    })

                    total_savings += savings

    # ===============================
    # OVERLAP DETECTION
    # ===============================

    tool_names = [tool["name"] for tool in tools]

    if (
        "Cursor" in tool_names and
        "GitHub Copilot" in tool_names
    ):

        recommendations.append({
            "tool": "Overlap",
            "message": "Cursor and Copilot overlap heavily for coding.",
            "savings": 20,
        })

        total_savings += 20

    return {
        "recommendations": recommendations,
        "total_savings": round(total_savings, 2),
    }