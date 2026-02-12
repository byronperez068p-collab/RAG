# Guía Paso a Paso: El Hack de n8n Cloud + NotebookLM

Esta guía te explica cómo conectar tu n8n en la nube con tu NotebookLM local a través del puente que hemos construido.

## Requisitos Previos
1. Tener el puente corriendo en tu ordenador (`python bridge.py`).
2. Tener instalado **Ngrok** (descárgalo en [ngrok.com](https://ngrok.com/)).

---

## Paso 1: Abrir el túnel en tu ordenador
El puente escucha en el puerto **8002**. Para que n8n Cloud pueda verlo, abre una terminal en tu ordenador y escribe:

```bash
ngrok http 8002
```

Verás una pantalla negra con una URL que dice `Forwarding`. Será algo parecido a:
`https://a1b2-c3d4.ngrok-free.dev`

**¡OJO!**: A veces termina en `.app` y otras veces en **`.dev`**. Debes copiarla EXACTAMENTE como aparece en tu pantalla negra. Si n8n te dice "Offline", revisa si has puesto `.app` en lugar de `.dev`.

---

## Paso 2: Configurar n8n Cloud
Ve a tu flujo de n8n en el Cloud:

1. Busca el nodo **HTTP Request** (o el nodo que estés usando para NotebookLM).
2. En el campo **URL**, pega la dirección de Ngrok que copiaste, seguida de `/call` (para hacer consultas) o `/notebooks` (para listar).
   - Ejemplo para consulta: `https://a1b2-c3d4.ngrok-free.app/call`
3. Asegúrate de que el método sea **POST**.
4. En el **Body**, envía el JSON que el puente espera:
```json
{
  "name": "notebook_query",
  "arguments": {
    "query": "Haz un resumen de mis notas",
    "notebook_id": "TU_ID_DE_CUADERNO"
  }
}
```

---

## Paso 3: Probar la conexión
1. Ejecuta el nodo en n8n Cloud.
2. Mira la terminal donde tienes corriendo `bridge.py`.
3. Verás que entra una petición: `POST /call 200 OK`.
4. n8n Cloud recibirá la respuesta de NotebookLM como si estuviera conectado directamente.

---

## Notas Importantes
- **Puerto 3002**: Tienes razón, tu app está actualmente en `http://192.168.4.158:3002/`. Los puertos pueden cambiar si dejas procesos zombis abiertos, pero ese es el correcto ahora mismo.
- **Seguridad**: Ngrok es seguro, pero recuerda cerrar el terminal cuando no lo uses para cerrar el túnel.
- **Tokens**: Gracias a las optimizaciones que hicimos (ventana de 10 mensajes), n8n no gastará tus tokens de golpe incluso si el chat es largo.

¡Pruébalo y dime si n8n Cloud ya recibe los datos!
