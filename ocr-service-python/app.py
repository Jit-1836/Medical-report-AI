# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import os
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"
import easyocr
from PIL import Image
import io

app = Flask(__name__)
CORS(app)  # allow requests from Node.js frontend

reader = easyocr.Reader(['en', 'hi'], gpu=False)  # add 'or' for Odia if needed later

@app.route('/ocr', methods=['POST'])
def ocr_extract():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    try:
        # Read image directly from memory → no disk needed
        img = Image.open(io.BytesIO(file.read()))
        
        # Optional: simple preprocessing
        img = img.convert('L')  # grayscale helps many scans

        result = reader.readtext(img, detail=0, paragraph=True)
        text = "\n\n".join(result)

        return jsonify({
            "success": True,
            "extracted_text": text.strip(),
            "message": "OCR completed"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)