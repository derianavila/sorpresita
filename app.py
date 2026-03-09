from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def inicio():
    return render_template("inicio.html")

@app.route("/mensaje")
def mensaje():
    return render_template("mensaje.html")

@app.route("/ramo")
def ramo():
    return render_template("ramo.html")

if __name__ == "__main__":
    app.run(debug=True)