import json
import random

def generate_products():
    products = []
    id_counter = 1

    def add_category(cat_name, count, keywords, title_prefix, price_range):
        nonlocal id_counter
        for i in range(count):
            kw = random.choice(keywords)
            image = f"https://loremflickr.com/400/400/{kw}?lock={id_counter}"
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
                "description": f"Yangi {cat_name.lower()} mahsuloti, yuqori sifat va zamonaviy dizayn.",
                "badge": random.choice(["Yangi", "Xit", "Chegirma", "Top", "Premium", None, None])
            })
            id_counter += 1

    add_category("Smartfonlar", 30, ["smartphone", "mobile", "android", "iphone"], "Smartfon Model", (2000000, 15000000))
    add_category("Noutbuklar", 30, ["laptop", "macbook", "notebook"], "Noutbuk Model", (4000000, 25000000))
    add_category("Televizorlar", 30, ["tv", "television", "smart-tv"], "Televizor Model", (2000000, 20000000))
    add_category("Maktab formasi", 30, ["uniform", "school-clothes", "student"], "Maktab formasi", (150000, 600000))
    add_category("Kiyim-kechak", 100, ["tshirt", "pants", "hoodie", "sportswear", "jacket", "fashion"], "Kiyim", (50000, 1000000))
    add_category("Avto mahsulotlar", 50, ["car-accessories", "auto", "dashcam"], "Avto mahsulot", (100000, 5000000))
    add_category("Aqlli soatlar", 30, ["smartwatch", "watch"], "Aqlli soat", (500000, 8000000))
    add_category("Aksessuarlar", 30, ["headphones", "charger", "earbuds"], "Aksessuar", (50000, 2000000))

    with open('products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=4)
        
    print(f"Generated {len(products)} products with loremflickr URLs.")

if __name__ == '__main__':
    generate_products()
