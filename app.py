from flask import Flask, render_template, jsonify
from chartink_fetcher import start_background_task
import os

app = Flask(__name__)

# Start background fetcher
start_background_task()

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/logs')
def get_logs():
    suda_buy_logs, suda_sell_logs, adx_buy_logs = [], [], []
    aayushi_buy_logs, aayushi_sell_logs = [], []
    if os.path.exists("log.txt"):
        with open("log.txt", "r") as f:
            lines = f.readlines()
        for line in lines[-100:]:  # Only last 100 entries
            if "Aayushi Buy Entry" in line:
                aayushi_buy_logs.append(line.strip())
            elif "Aayushi Sell Entry" in line:
                aayushi_sell_logs.append(line.strip())
            elif "ADX Buy Entry" in line:
                adx_buy_logs.append(line.strip())
            elif "Suda Buy Entry" in line:
                suda_buy_logs.append(line.strip())
            elif "Suda Sell Entry" in line:
                suda_sell_logs.append(line.strip())
    return jsonify({
        "suda_buy": suda_buy_logs,
        "suda_sell": suda_sell_logs,
        "adx_buy": adx_buy_logs,
        "aayushi_buy": aayushi_buy_logs,
        "aayushi_sell": aayushi_sell_logs
    })

if __name__ == '__main__':
    app.run(debug=True)
