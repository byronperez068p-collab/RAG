import asyncio
import json
import os
from starlette.applications import Starlette
from starlette.responses import JSONResponse
from starlette.routing import Route
from starlette.requests import Request
from starlette.middleware.cors import CORSMiddleware
import uvicorn

# Configuración
MCP_PATH = r"C:\Users\bperez\.local\bin\notebooklm-mcp.exe"

class MCPBridge:
    def __init__(self, path):
        self.path = path
        self.process = None
        self.id_counter = 1
        self.initialized = False

    async def start(self):
        try:
            self.process = await asyncio.create_subprocess_exec(
                self.path,
                stdin=asyncio.subprocess.PIPE,
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE
            )
            print(f"🚀 Proceso MCP iniciado: {self.path}")
            
            # 1. Initialize
            await self.send_request("initialize", {
                "protocolVersion": "2024-11-05",
                "capabilities": {},
                "clientInfo": {"name": "NexusBridge", "version": "1.0.0"}
            })
            
            # 2. Initialized notification
            await self.send_notification("notifications/initialized", {})
            self.initialized = True
            print("✅ MCP Inicializado correctamente")
        except Exception as e:
            print(f"❌ Error al iniciar MCP: {e}")

    async def send_request(self, method, params):
        req_id = self.id_counter
        self.id_counter += 1
        request = {
            "jsonrpc": "2.0",
            "method": method,
            "params": params,
            "id": req_id
        }
        return await self._communicate(request)

    async def send_notification(self, method, params):
        request = {
            "jsonrpc": "2.0",
            "method": method,
            "params": params
        }
        self.process.stdin.write((json.dumps(request) + "\n").encode())
        await self.process.stdin.drain()

    async def _communicate(self, request):
        if not self.process:
            return {"error": "MCP no está iniciado"}
            
        line_to_send = json.dumps(request) + "\n"
        self.process.stdin.write(line_to_send.encode())
        await self.process.stdin.drain()
        
        while True:
            line = await self.process.stdout.readline()
            if not line:
                break
            try:
                response = json.loads(line.decode())
                # Ignorar notificaciones o respuestas que no coinciden con nuestro ID
                if response.get("id") == request.get("id"):
                    return response
            except:
                continue
        return {"error": "No hay respuesta del MCP"}

bridge = MCPBridge(MCP_PATH)

async def handle_call(request: Request):
    try:
        data = await request.json()
        tool_name = data.get("name")
        arguments = data.get("arguments", {})
        
        print(f"🛠 Llamando a herramienta: {tool_name}")
        response = await bridge.send_request("tools/call", {
            "name": tool_name,
            "arguments": arguments
        })
        return JSONResponse(response)
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

async def handle_list_tools(request: Request):
    response = await bridge.send_request("tools/list", {})
    return JSONResponse(response)

async def handle_list_notebooks(request: Request):
    # Atajo específico para listar libretas usando la herramienta correspondiente
    response = await bridge.send_request("tools/call", {
        "name": "notebook_list",
        "arguments": {}
    })
    return JSONResponse(response)

app = Starlette(
    routes=[
        Route("/call", endpoint=handle_call, methods=["POST"]),
        Route("/tools", endpoint=handle_list_tools, methods=["GET"]),
        Route("/notebooks", endpoint=handle_list_notebooks, methods=["GET"]),
    ],
    on_startup=[bridge.start]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    print("📡 Puente Nexus-MCP escuchando en http://localhost:8002")
    uvicorn.run(app, host="0.0.0.0", port=8002)
