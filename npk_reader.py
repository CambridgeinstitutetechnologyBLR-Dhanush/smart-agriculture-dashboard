import serial
import json
import re

ser = serial.Serial("COM15", 115200, timeout=1)

while True:
    try:
        line = ser.readline().decode("utf-8").strip()

        print(line)

        match = re.search(
            r'"nitrogen":(\d+),"phosphorus":(\d+),"potassium":(\d+)',
            line
        )

        if match:
            data = {
                "nitrogen": int(match.group(1)),
                "phosphorus": int(match.group(2)),
                "potassium": int(match.group(3))
            }

            with open("npk_data.json", "w") as f:
                json.dump(data, f)

    except Exception as e:
        print(e)