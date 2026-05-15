from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

# Create Database
conn = sqlite3.connect("payslip.db")
c = conn.cursor()

c.execute("""
CREATE TABLE IF NOT EXISTS payslips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    emp_id TEXT,
    filename TEXT
)
""")

# Insert PDF Record
c.execute(
    "SELECT * FROM payslips WHERE filename=?",
    ("1074274_03_2026.pdf",)
)
data = c.fetchone()

if not data:
    c.execute(
        "INSERT INTO payslips(emp_id, filename) VALUES(?, ?)",
        ("237702", "1074274_03_2026.pdf")
    )
conn.commit()
conn.close()

# Get Payslip List
@app.route("/payslips/<emp_id>")
def get_payslips(emp_id):

    conn = sqlite3.connect("payslip.db")
    c = conn.cursor()

    c.execute(
        "SELECT filename FROM payslips WHERE emp_id=?",
        (emp_id,)
    )

    files = c.fetchall()

    conn.close()

    result = [x[0] for x in files]

    return jsonify(result)

# Open PDF
@app.route("/download/<filename>")
def download(filename):
    return send_from_directory("uploads", filename)

if __name__ == "__main__":
    app.run(debug=True)