from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/message', methods=['POST'])
def get_message():
    data = request.json
    name = data.get('name', '').strip()
    
    if not name:
        return jsonify({"error": "Name is required"}), 400
        
    # Using the exact python logic from your updated code
    l = "I"
    y = "you"
    
    love_line = f"{l} ❤️ {y}"
    name_line  = f"{name}!"
    
    return jsonify({"love_line": love_line, "name_line": name_line})

if __name__ == '__main__':
    print("Starting your Romantic Python Server! 🚀")
    app.run(debug=True, port=5000)
