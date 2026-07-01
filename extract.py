import PyPDF2
import re
import json

def extract_roll_numbers(pdf_path, output_js):
    roll_numbers = set()
    roll_no_pattern = re.compile(r'\b\d{7}\b')
    
    with open(pdf_path, 'rb') as f:
        reader = PyPDF2.PdfReader(f)
        for i, page in enumerate(reader.pages):
            text = page.extract_text()
            if text:
                matches = roll_no_pattern.findall(text)
                for match in matches:
                    roll_numbers.add(match)
    
    roll_numbers_list = sorted(list(roll_numbers))
    
    with open(output_js, 'w') as f:
        f.write("const rollNumbers = " + json.dumps(roll_numbers_list) + ";")
        
    print(f"Extracted {len(roll_numbers_list)} roll numbers to {output_js}")

if __name__ == "__main__":
    extract_roll_numbers('011-2026 Gr-B Pre 2026 - Result.pdf', 'data.js')
