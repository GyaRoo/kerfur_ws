from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("hub")

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

# List of all currently-connected WebSocket clients
connected_clients: list[WebSocket] = []


@app.get("/")
def root():
    return FileResponse("static/index.html")


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    connected_clients.append(websocket)
    log.info(f"client connected, {len(connected_clients)} total")

    try:
        while True:
            # Wait for a message from this client
            message = await websocket.receive_text()
            log.info(f"received: {message}")

            # Forward to all OTHER clients
            for other in connected_clients:
                if other is not websocket:
                    try:
                        await other.send_text(message)
                    except Exception as e:
                        log.warning(f"failed to send to client: {e}")

    except WebSocketDisconnect:
        log.info("client disconnected")
    finally:
        if websocket in connected_clients:
            connected_clients.remove(websocket)
        log.info(f"{len(connected_clients)} clients remain")

@app.get("/control")
def control():
    return FileResponse("static/control.html")
    
@app.get("/talk")
def talk():
    return FileResponse("static/talk.html")