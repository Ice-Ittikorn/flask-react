from flask import Blueprint, jsonify

main = Blueprint('main', __name__)

@main.route("/")  # <-- เปลี่ยนจาก /api/hello เป็น /
def home():
    return "<h1>Welcome to the Home Page!</h1>"
from flask import Blueprint, request, jsonify

main = Blueprint('main', __name__)

@main.route("/add", methods=["POST"])
def add_number():
    data = request.get_json()
    number = data.get("number")
    result = int(number) + 4
    return jsonify({"result": result})
