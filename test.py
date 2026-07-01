import PyPDF2

with open('011-2026 Gr-B Pre 2026 - Result.pdf', 'rb') as f:
    reader = PyPDF2.PdfReader(f)
    print(reader.pages[0].extract_text())
