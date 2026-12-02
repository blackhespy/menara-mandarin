# Gabungkan src/data.js ke src/app.html -> index.html
from pathlib import Path
app = Path("src/app.html").read_text(encoding="utf-8")
data = Path("src/data.js").read_text(encoding="utf-8")
Path("index.html").write_text(app.replace("/*DATA*/", data), encoding="utf-8")
print("index.html dibuat")
