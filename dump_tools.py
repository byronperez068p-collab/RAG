import requests
import json

try:
    r = requests.get("http://localhost:8001/tools")
    if r.status_code == 200:
        with open("mcp_tools.json", "w", encoding="utf-8") as f:
            json.dump(r.json(), f, indent=2)
        print("Tools saved to mcp_tools.json")
    else:
        print(f"Error: {r.status_code}")
except Exception as e:
    print(f"Failed: {e}")
