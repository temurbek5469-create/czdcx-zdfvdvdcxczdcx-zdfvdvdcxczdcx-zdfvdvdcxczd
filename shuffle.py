import json
import random

with open('products.json', 'r', encoding='utf-8') as f:
    products = json.load(f)

random.shuffle(products)

with open('products.json', 'w', encoding='utf-8') as f:
    json.dump(products, f, ensure_ascii=False, indent=4)

print("Mahsulotlar muvaffaqiyatli aralashtirildi.")
