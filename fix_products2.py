import json
import random
import urllib.request

def generate_perfect_products():
    # Fetch real images from dummyjson
    req = urllib.request.Request('https://dummyjson.com/products?limit=200', headers={'User-Agent': 'Mozilla/5.0'})
    response = urllib.request.urlopen(req).read()
    data = json.loads(response)
    
    img_db = {
        "Smartfonlar": [],
        "Noutbuklar": [],
        "Televizorlar": [], # will fallback to laptops/screens if none
        "Maktab formasi": [],
        "Kiyim-kechak": [],
        "Avto mahsulotlar": [],
        "Aqlli soatlar": [],
        "Aksessuarlar": []
    }
    
    for p in data['products']:
        cat = p['category']
        img = p['thumbnail']
        
        if 'smartphone' in cat or 'mobile' in cat:
            img_db["Smartfonlar"].append(img)
        elif 'laptop' in cat:
            img_db["Noutbuklar"].append(img)
            img_db["Televizorlar"].append(img) # using laptop screens as fallback for TVs
        elif 'shirt' in cat or 'dress' in cat or 'shoe' in cat or 'top' in cat:
            img_db["Kiyim-kechak"].append(img)
            img_db["Maktab formasi"].append(img)
        elif 'watch' in cat:
            img_db["Aqlli soatlar"].append(img)
        elif 'vehicle' in cat or 'motorcycle' in cat or 'automotive' in cat:
            img_db["Avto mahsulotlar"].append(img)
        elif 'accessory' in cat or 'sunglasses' in cat or 'jewelery' in cat:
            img_db["Aksessuarlar"].append(img)

    # Fallbacks if some categories are empty
    if not img_db["Televizorlar"]:
        img_db["Televizorlar"] = ["https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"]
    if not img_db["Smartfonlar"]:
        img_db["Smartfonlar"] = ["https://cdn.dummyjson.com/product-images/2/thumbnail.jpg"]
    if not img_db["Noutbuklar"]:
        img_db["Noutbuklar"] = ["https://cdn.dummyjson.com/product-images/6/thumbnail.png"]
    if not img_db["Maktab formasi"]:
        img_db["Maktab formasi"] = ["https://cdn.dummyjson.com/product-images/15/thumbnail.jpg"]
    if not img_db["Kiyim-kechak"]:
        img_db["Kiyim-kechak"] = ["https://cdn.dummyjson.com/product-images/15/thumbnail.jpg"]
    if not img_db["Avto mahsulotlar"]:
        img_db["Avto mahsulotlar"] = ["https://cdn.dummyjson.com/product-images/12/thumbnail.jpg"]
    if not img_db["Aqlli soatlar"]:
        img_db["Aqlli soatlar"] = ["https://cdn.dummyjson.com/product-images/13/thumbnail.jpg"]
    if not img_db["Aksessuarlar"]:
        img_db["Aksessuarlar"] = ["https://cdn.dummyjson.com/product-images/14/thumbnail.jpg"]

    # Now generate the 330 products
    products = []
    id_counter = 1

    def add_category(cat_name, count, title_prefix, price_range):
        nonlocal id_counter
        for i in range(count):
            images = img_db[cat_name]
            image = random.choice(images)
            price = random.randint(price_range[0], price_range[1]) // 1000 * 1000
            products.append({
                "id": id_counter,
                "title": f"{title_prefix} {i+1}",
                "price": price,
                "oldPrice": price + random.randint(100000, 500000) // 1000 * 1000,
                "image": image,
                "category": cat_name,
                "rating": round(random.uniform(4.0, 5.0), 1),
                "reviewsCount": random.randint(10, 500),
                "description": f"Yangi va sifatli {cat_name.lower()} mahsuloti, zamonaviy dizayn va qulaylik.",
                "badge": random.choice(["Yangi", "Xit", "Chegirma", "Top", "Premium", None, None])
            })
            id_counter += 1

    add_category("Smartfonlar", 30, "Smartfon", (2000000, 15000000))
    add_category("Noutbuklar", 30, "Noutbuk", (4000000, 25000000))
    add_category("Televizorlar", 30, "Smart TV Televizor", (2000000, 20000000))
    add_category("Maktab formasi", 30, "Maktab Formasi (Qizlar va O'g'il bolalar)", (150000, 600000))
    add_category("Kiyim-kechak", 100, "Zamonaviy Kiyim-kechak", (50000, 1000000))
    add_category("Avto mahsulotlar", 50, "Avto Aksessuar", (100000, 5000000))
    add_category("Aqlli soatlar", 30, "Aqlli Soat", (500000, 8000000))
    add_category("Aksessuarlar", 30, "Aksessuar", (50000, 2000000))

    random.shuffle(products)

    with open('products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=4)
        
    print(f"Generated 330 products with perfect images from dummyjson.")

if __name__ == '__main__':
    generate_perfect_products()
