from flask import Flask, render_template, request, jsonify
from main import run_agents


app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/run", methods=["POST"])
def run():
    user_input = request.json["query"]
    result = run_agents(user_input)

    return jsonify(result)


if __name__=="__main__":
    app.run(debug=True, use_reloader=False)