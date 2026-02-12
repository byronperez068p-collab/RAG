# Requisitos Mínimos: NotebookLM en n8n Cloud

Para que tu n8n pueda hablar con NotebookLM, solo necesitas que estos **3 elementos** estén activos al mismo tiempo en tu ordenador:

### 1. El Puente (Bridge)
Es el archivo `bridge.py` que hemos creado. Es el que recibe las órdenes de n8n y se las pasa al sistema de NotebookLM.
*   **Estado**: Debe estar corriendo (`python bridge.py`).
*   **Función**: "Traduce" internet a comandos locales.

### 2. El Túnel (Ngrok)
Como n8n Cloud vive en internet y tu ordenador está en tu casa/oficina, necesitas un túnel que los conecte.
*   **Estado**: Debe estar corriendo (`ngrok http 8002`).
*   **Función**: Te da la URL pública (ej: `.ngrok-free.dev`) que pondrás en n8n.

### 3. Sesión Activa de NotebookLM
El sistema MCP funciona "usando" tu navegador de forma interna. 
*   **Requisito**: Debes haber iniciado sesión en NotebookLM en tu Chrome/Edge al menos una vez para que el sistema reconozca tu cuenta.

---

### En resumen, ¿qué pongo en n8n?
*   **URL**: Tu dirección de Ngrok + `/call`
*   **Método**: `POST`
*   **Cuerpo (JSON)**:
```json
{
  "name": "notebook_query",
  "arguments": {
    "query": "Tu pregunta aquí",
    "notebook_id": "ID_DE_TU_LIBRETA"
  }
}
```

**Si estos 3 puntos están OK, NotebookLM funcionará siempre en tu n8n Cloud.**
