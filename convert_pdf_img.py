import fitz  # PyMuPDF
from PIL import Image

def pdf_to_png(pdf_path, output_folder):
    doc = fitz.open(pdf_path)  
    for i, page in enumerate(doc):
        pix = page.get_pixmap() 
        pix.save(f"{output_folder}/page_{i + 1}.png", "PNG")
# Example usage
pdf_to_png("/home/ubuntu/Playground/document-processor-frontend/04042025143305_0 (1).pdf", "/home/ubuntu/Playground/document-processor-frontend/images")
