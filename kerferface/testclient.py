import asyncio
import json
import sys
import websockets


async def receiver(ws):
    """Print every message received from the hub."""
    try:
        async for message in ws:
            print(f"<- {message}")
    except websockets.exceptions.ConnectionClosed:
        print("connection closed by hub")


async def sender(ws):
    """Run a demo sequence of commands."""
    commands = [
        {"type": "setExpression", "name": "happy"},
        {"type": "setExpression", "name": "smug"},
        {"type": "lookAt", "x": 0.5, "y": 0.0},
        {"type": "lookAt", "x": -0.5, "y": 0.0},
        {"type": "lookAt", "x": 0.0, "y": 0.0},
        {"type": "setExpression", "name": "sleepy"},
        {"type": "setExpression", "name": "neutral"},
    ]

    for cmd in commands:
        await asyncio.sleep(2)
        text = json.dumps(cmd)
        print(f"-> {text}")
        await ws.send(text)


async def main():
    url = sys.argv[1] if len(sys.argv) > 1 else "ws://localhost:8000/ws"
    print(f"connecting to {url}")

    async with websockets.connect(url) as ws:
        print("connected")
        # Run receiver and sender concurrently
        await asyncio.gather(receiver(ws), sender(ws))


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\ninterrupted")