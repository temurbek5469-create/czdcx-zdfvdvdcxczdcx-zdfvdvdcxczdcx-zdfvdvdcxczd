import json
import random

def generate_fixed_products():
    products = []
    id_counter = 1

    img_db = {
        "Smartfonlar": [
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=400&auto=format&fit=crop"
        ],
        "Noutbuklar": [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=400&auto=format&fit=crop"
        ],
        "Televizorlar": [
            "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1601944177325-f8867652837f?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1528928441742-b4ccce1bb593?q=80&w=400&auto=format&fit=crop"
        ],
        "Maktab formasi": [
            "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1503944583220-79d8926dd5e2?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=400&auto=format&fit=crop"
        ],
        "Kiyim-kechak": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400&auto=format&fit=crop"
        ],
        "Avto mahsulotlar": [
            "https://images.unsplash.com/photo-1600706432502-77a0e2e32771?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=400&auto=format&fit=crop"
        ],
        "Aqlli soatlar": [
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=400&auto=format&fit=crop"
        ],
        "Aksessuarlar": [
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1609592424109-dd773950005a?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1562975079-080c354746f5?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop"
        ]
    }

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
        
    print(f"Generated and shuffled {len(products)} products with accurate images and prices.")

if __name__ == '__main__':
    generate_fixed_products()
