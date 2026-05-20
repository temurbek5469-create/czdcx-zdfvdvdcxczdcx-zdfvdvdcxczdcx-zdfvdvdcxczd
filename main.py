import http.server
import socketserver
import os
import json
from urllib.parse import urlparse, parse_qs

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))
DB_FILE = os.path.join(DIRECTORY, "products.json")

DEFAULT_PRODUCTS = [
    {
        "id": 1,
        "title": "Apple iPhone 16 Pro Max 256GB Natural Titanium",
        "price": 18900000,
        "oldPrice": 21500000,
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=400&auto=format&fit=crop",
        "category": "Smartfonlar",
        "rating": 5.0,
        "reviewsCount": 124,
        "description": "Titan korpus, 48MP kamera tizimi, A18 Pro chipset va mukammal batareya quvvati.",
        "badge": "Xit"
    },
    {
        "id": 2,
        "title": "Apple MacBook Pro M3 14\" Space Gray 8GB/512GB",
        "price": 23500000,
        "oldPrice": 26000000,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop",
        "category": "Noutbuklar",
        "rating": 4.8,
        "reviewsCount": 42,
        "description": "M3 protsessor, yorqin Liquid Retina XDR displey va 22 soatgacha ishlash vaqti.",
        "badge": "Yangi"
    },
    {
        "id": 3,
        "title": "Simsiz quloqchin Apple AirPods Max Silver",
        "price": 6200000,
        "oldPrice": 7000000,
        "image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=400&auto=format&fit=crop",
        "category": "Quloqchinlar",
        "rating": 4.7,
        "reviewsCount": 89,
        "description": "Shovqinni bekor qilish (ANC), premium ovoz va qulay bosh to'ri bilan jihozlangan.",
        "badge": "Top"
    },
    {
        "id": 4,
        "title": "Aqlli soat Apple Watch Series 10 Aluminum 46mm",
        "price": 5600000,
        "oldPrice": 6200000,
        "image": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=400&auto=format&fit=crop",
        "category": "Aqlli soatlar",
        "rating": 4.9,
        "reviewsCount": 37,
        "description": "Yangi kattaroq displey, doimiy o'lchov datchiklari va tezkor zaryadlanish tizimi.",
        "badge": "Yangi"
    },
    {
        "id": 5,
        "title": "Samsung Galaxy S24 Ultra 12/512GB Titanium Black",
        "price": 14200000,
        "oldPrice": 16500000,
        "image": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=400&auto=format&fit=crop",
        "category": "Smartfonlar",
        "rating": 4.9,
        "reviewsCount": 95,
        "description": "Galaxy AI sun'iy intellekt tizimi, 200MP kamera, o'rnatilgan S-Pen stilosi.",
        "badge": "Chegirma"
    },
    {
        "id": 6,
        "title": "Lenovo Legion 5 AMD Ryzen 7 16GB/1TB SSD RTX4060",
        "price": 12800000,
        "oldPrice": 14000000,
        "image": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=400&auto=format&fit=crop",
        "category": "Noutbuklar",
        "rating": 4.7,
        "reviewsCount": 26,
        "description": "O'yin va dizayn uchun maxsus noutbuk, kuchli RTX4060 videokartasi va 165Hz ekran.",
        "badge": "Mashhur"
    },
    {
        "id": 7,
        "title": "Simsiz quloqchin JBL Tour One M2 ANC Black",
        "price": 3100000,
        "oldPrice": 3500000,
        "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop",
        "category": "Quloqchinlar",
        "rating": 4.5,
        "reviewsCount": 19,
        "description": "Professional True Adaptive ANC, JBL Pro Sound ovozi va 50 soatlik ish vaqti.",
        "badge": "Top"
    },
    {
        "id": 8,
        "title": "Tashqi akkumulyator Anker PowerCore 20000mAh 22.5W",
        "price": 450000,
        "oldPrice": 550000,
        "image": "https://images.unsplash.com/photo-1609592424109-dd773950005a?q=80&w=400&auto=format&fit=crop",
        "category": "Aksessuarlar",
        "rating": 4.9,
        "reviewsCount": 110,
        "description": "Tezkor zaryadlovchi powerbank, bir vaqtning o'zida 3ta qurilmani quvvatlash imkoniyati.",
        "badge": "Xit"
    },
    {
        "id": 9,
        "title": "Xiaomi 14 Ultra 16/512GB White",
        "price": 12500000,
        "oldPrice": 14500000,
        "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop",
        "category": "Smartfonlar",
        "rating": 4.9,
        "reviewsCount": 43,
        "description": "Leica professional optikasi, 1-dyuymli asosiy sensor, 120W tezkor quvvatlash tizimi.",
        "badge": "Super Kamera"
    },
    {
        "id": 10,
        "title": "Asus ROG Strix G16 Intel i9 16GB/1TB SSD RTX4070",
        "price": 21900000,
        "oldPrice": 24000000,
        "image": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=400&auto=format&fit=crop",
        "category": "Noutbuklar",
        "rating": 5.0,
        "reviewsCount": 15,
        "description": "Ekstremal o'yinlar uchun noutbuk, Intel i9 13-avlod va kuchli RTX 4070 videokartasi.",
        "badge": "Ekstremal"
    },
    {
        "id": 11,
        "title": "Samsung Galaxy Watch Ultra Titanium 47mm",
        "price": 8200000,
        "oldPrice": 9000000,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop",
        "category": "Aqlli soatlar",
        "rating": 4.8,
        "reviewsCount": 22,
        "description": "Ekstremal sharoitlar uchun titanium korpus, 100 metrgacha suv o'tkazmaslik va 100 soatlik batareya.",
        "badge": "Yangi"
    },
    {
        "id": 12,
        "title": "Sony WH-1000XM5 Premium ANC Headphones",
        "price": 4800000,
        "oldPrice": 5300000,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop",
        "category": "Quloqchinlar",
        "rating": 4.9,
        "reviewsCount": 175,
        "description": "Jahondagi eng yaxshi shovqin bekor qiluvchi quloqchinlar, 30 soatlik batareya va sensor boshqaruv.",
        "badge": "Premium"
    },
    {
        "id": 13,
        "title": "Sandisk Extreme Portable SSD 1TB USB 3.2",
        "price": 1400000,
        "oldPrice": 1700000,
        "image": "https://images.unsplash.com/photo-1562975079-080c354746f5?q=80&w=400&auto=format&fit=crop",
        "category": "Aksessuarlar",
        "rating": 4.8,
        "reviewsCount": 64,
        "description": "Zarbalarga va suvga chidamli, 1050MB/s tezlikka ega portativ tashqi SSD disk.",
        "badge": "Tezkor"
    },
    {
        "id": 14,
        "title": "Apple iPad Pro M4 11\" Wi-Fi 256GB Space Black",
        "price": 13900000,
        "oldPrice": 15500000,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400&auto=format&fit=crop",
        "category": "Aksessuarlar",
        "rating": 5.0,
        "reviewsCount": 31,
        "description": "Ultra-ingichka dizayn, inqilobiy Tandem OLED displey va eng qudratli Apple M4 chipi.",
        "badge": "Top"
    },
    {
        "id": 15,
        "title": "Samsung Galaxy Buds3 Pro Silver",
        "price": 2600000,
        "oldPrice": 3000000,
        "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop",
        "category": "Quloqchinlar",
        "rating": 4.7,
        "reviewsCount": 48,
        "description": "Futuristik dizayn neon chiroqlari bilan, Hi-Fi yuqori aniqlikdagi ovoz va aqlli ANC.",
        "badge": "Yangi"
    },
    {
        "id": 16,
        "title": "Xiaomi Mi Band 9 Active Smart Band",
        "price": 490000,
        "oldPrice": 590000,
        "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=400&auto=format&fit=crop",
        "category": "Aqlli soatlar",
        "rating": 4.6,
        "reviewsCount": 150,
        "description": "Yorqin AMOLED ekran, 21 kungacha batareya quvvati, 150 xildan ortiq sport rejimlari.",
        "badge": "Hamyonbop"
    },
    {
        "id": 17,
        "title": "OnePlus 12 16/512GB Silky Black",
        "price": 9500000,
        "oldPrice": 11000000,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop",
        "category": "Smartfonlar",
        "rating": 4.8,
        "reviewsCount": 57,
        "description": "Snapdragon 8 Gen 3, Hasselblad uchinchi avlod kamerasi, 100W tezkor zaryadlash.",
        "badge": "Flagman"
    },
    {
        "id": 18,
        "title": "Logitech MX Master 3S Wireless Mouse",
        "price": 1300000,
        "oldPrice": 1600000,
        "image": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=400&auto=format&fit=crop",
        "category": "Aksessuarlar",
        "rating": 4.9,
        "reviewsCount": 88,
        "description": "Ergonomik simsiz sichqoncha, jim tugmalar va yuqori aniqlikdagi 8K DPI datchik.",
        "badge": "Xit"
    }
]

def load_db():
    if not os.path.exists(DB_FILE):
        with open(DB_FILE, 'w', encoding='utf-8') as f:
            json.dump(DEFAULT_PRODUCTS, f, ensure_ascii=False, indent=4)
        return DEFAULT_PRODUCTS
    try:
        with open(DB_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return DEFAULT_PRODUCTS

def save_db(products):
    with open(DB_FILE, 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=4)

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Allow CORS
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        parsed_url = urlparse(self.path)
        if parsed_url.path == '/api/products':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.end_headers()
            products_list = load_db()
            response_bytes = json.dumps(products_list, ensure_ascii=False).encode('utf-8')
            self.wfile.write(response_bytes)
        else:
            super().do_GET()

    def do_POST(self):
        parsed_url = urlparse(self.path)
        if parsed_url.path == '/api/products':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            try:
                new_product = json.loads(post_data.decode('utf-8'))
                products_list = load_db()
                
                # Assign ID if not exists
                if 'id' not in new_product or not new_product['id']:
                    import time
                    new_product['id'] = int(time.time() * 1000)
                
                products_list.append(new_product)
                save_db(products_list)
                
                self.send_response(201)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.end_headers()
                response = {"status": "success", "message": "Mahsulot qo'shildi", "product": new_product}
                self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
            except Exception as e:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.end_headers()
                response = {"status": "error", "message": str(e)}
                self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
        else:
            super().do_POST()

    def do_DELETE(self):
        parsed_url = urlparse(self.path)
        if parsed_url.path == '/api/products':
            query_params = parse_qs(parsed_url.query)
            product_id = query_params.get('id', [None])[0]
            if product_id is not None:
                try:
                    product_id = int(product_id)
                    products_list = load_db()
                    original_len = len(products_list)
                    products_list = [p for p in products_list if p['id'] != product_id]
                    
                    if len(products_list) < original_len:
                        save_db(products_list)
                        self.send_response(200)
                        self.send_header('Content-Type', 'application/json; charset=utf-8')
                        self.end_headers()
                        response = {"status": "success", "message": "Mahsulot o'chirildi"}
                        self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
                    else:
                        self.send_response(404)
                        self.send_header('Content-Type', 'application/json; charset=utf-8')
                        self.end_headers()
                        response = {"status": "error", "message": "Mahsulot topilmadi"}
                        self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
                except ValueError:
                    self.send_response(400)
                    self.send_header('Content-Type', 'application/json; charset=utf-8')
                    self.end_headers()
                    response = {"status": "error", "message": "Noto'g'ri ID formati"}
                    self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
            else:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.end_headers()
                response = {"status": "error", "message": "Mahsulot IDsi berilmagan"}
                self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

if __name__ == "__main__":
    # Initialize DB file on startup
    load_db()
    
    # Avoid port sharing conflicts in case python is already running in background
    # TCPServer allows rebinding ports immediately
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Server http://localhost:{PORT} da muvaffaqiyatli ishga tushdi")
        print("Fayllar bazasi: products.json")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer to'xtatildi.")
