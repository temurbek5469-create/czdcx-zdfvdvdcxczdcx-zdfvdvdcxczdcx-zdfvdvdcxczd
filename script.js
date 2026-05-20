(function() {
    // ── Default Categories & Subcategories ──
    var categoriesData = [
        {
            name: "Smartfonlar",
            icon: "fas fa-mobile-alt",
            subs: [
                { title: "Brendlar", items: ["Apple iPhone", "Samsung Galaxy", "Xiaomi Redmi", "Realme", "OnePlus"] },
                { title: "Turi bo'yicha", items: ["Flagmanlar", "Hamyonbop telefonlar", "Tugmachali telefonlar", "O'yin uchun telefonlar"] },
                { title: "Telefon aksessuarlari", items: ["G'iloflar", "Himoya oynalari", "Zaryadlash qurilmalari", "Powerbanklar"] }
            ]
        },
        {
            name: "Noutbuklar",
            icon: "fas fa-laptop",
            subs: [
                { title: "Noutbuklar", items: ["Apple MacBook", "Asus ROG/TUF", "Lenovo Legion/IdeaPad", "HP Pavilion", "Acer Nitro"] },
                { title: "Kompyuter texnikasi", items: ["Monitorlar", "Tizimli bloklar", "Klaviatura va sichqonchalar", "Videokartalar", "Operativ xotira (RAM)"] }
            ]
        },
        {
            name: "Televizorlar",
            icon: "fas fa-tv",
            subs: [
                { title: "Televizorlar", items: ["Smart TV", "OLED/QLED", "4K va 8K"] },
                { title: "Brendlar", items: ["Samsung", "LG", "Sony", "TCL"] }
            ]
        },
        {
            name: "Kiyim-kechak",
            icon: "fas fa-tshirt",
            subs: [
                { title: "Kundalik", items: ["Futbolkalar", "Jinsilar", "Ko'ylaklar"] },
                { title: "Sport", items: ["Sport kostyumlar", "Krossovkalar"] }
            ]
        },
        {
            name: "Maktab formasi",
            icon: "fas fa-user-graduate",
            subs: [
                { title: "Qizlar uchun", items: ["Ko'ylaklar", "Yubkalar", "Bluzkalar"] },
                { title: "O'g'il bolalar", items: ["Kostyum-shim", "Ko'ylaklar", "Galsuklar"] }
            ]
        },
        {
            name: "Avto mahsulotlar",
            icon: "fas fa-car",
            subs: [
                { title: "Aksessuarlar", items: ["Chexollar", "Poliklar", "Avto-magnitolalar"] },
                { title: "Elektronika", items: ["Videoregistratorlar", "Radar detektorlar"] }
            ]
        },
        {
            name: "Quloqchinlar",
            icon: "fas fa-headphones",
            subs: [
                { title: "Quloqchinlar", items: ["Simsiz quloqchinlar", "Katta quloqchinlar (Over-ear)", "O'yin uchun quloqchinlar", "Simli quloqchinlar"] },
                { title: "Akustika", items: ["Portativ kolonka (JBL)", "Uy kinoteatrlari", "Soundbarlar", "Mikrofonlar"] }
            ]
        },
        {
            name: "Aqlli soatlar",
            icon: "fas fa-clock",
            subs: [
                { title: "Aqlli soatlar", items: ["Apple Watch", "Samsung Galaxy Watch", "Huawei Watch", "Amazfit Smartwatch"] },
                { title: "Fitnes brasletlar", items: ["Xiaomi Mi Band", "Huawei Band", "Bolalar uchun soatlar"] }
            ]
        },
        {
            name: "Aksessuarlar",
            icon: "fas fa-keyboard",
            subs: [
                { title: "Kabel va adapterlar", items: ["Type-C kabellar", "Lightning kabellar", "HDMI kabellar", "Tezkor quvvatlagichlar"] },
                { title: "Xotira va saqlash", items: ["Fleshkalar (USB)", "Tashqi HDD/SSD disklar", "MicroSD xotira kartalari"] }
            ]
        }
    ];

    // ── Fallback Default Products Array (For local file:// and API errors) ──
    var defaultProducts = [
        {
            id: 1,
            title: "Apple iPhone 16 Pro Max 256GB Natural Titanium",
            price: 18900000,
            oldPrice: 21500000,
            image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=400&auto=format&fit=crop",
            category: "Smartfonlar",
            rating: 5.0,
            reviewsCount: 124,
            description: "Titan korpus, 48MP kamera tizimi, A18 Pro chipset va mukammal batareya quvvati.",
            badge: "Xit"
        },
        {
            id: 2,
            title: "Apple MacBook Pro M3 14\" Space Gray 8GB/512GB",
            price: 23500000,
            oldPrice: 26000000,
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop",
            category: "Noutbuklar",
            rating: 4.8,
            reviewsCount: 42,
            description: "M3 protsessor, yorqin Liquid Retina XDR displey va 22 soatgacha ishlash vaqti.",
            badge: "Yangi"
        },
        {
            id: 3,
            title: "Simsiz quloqchin Apple AirPods Max Silver",
            price: 6200000,
            oldPrice: 7000000,
            image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=400&auto=format&fit=crop",
            category: "Quloqchinlar",
            rating: 4.7,
            reviewsCount: 89,
            description: "Shovqinni bekor qilish (ANC), premium ovoz va qulay bosh to'ri bilan jihozlangan.",
            badge: "Top"
        },
        {
            id: 4,
            title: "Aqlli soat Apple Watch Series 10 Aluminum 46mm",
            price: 5600000,
            oldPrice: 6200000,
            image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=400&auto=format&fit=crop",
            category: "Aqlli soatlar",
            rating: 4.9,
            reviewsCount: 37,
            description: "Yangi kattaroq displey, doimiy o'lchov datchiklari va tezkor zaryadlanish tizimi.",
            badge: "Yangi"
        },
        {
            id: 5,
            title: "Samsung Galaxy S24 Ultra 12/512GB Titanium Black",
            price: 14200000,
            oldPrice: 16500000,
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=400&auto=format&fit=crop",
            category: "Smartfonlar",
            rating: 4.9,
            reviewsCount: 95,
            description: "Galaxy AI sun'iy intellekt tizimi, 200MP kamera, o'rnatilgan S-Pen stilosi.",
            badge: "Chegirma"
        },
        {
            id: 6,
            title: "Lenovo Legion 5 AMD Ryzen 7 16GB/1TB SSD RTX4060",
            price: 12800000,
            oldPrice: 14000000,
            image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=400&auto=format&fit=crop",
            category: "Noutbuklar",
            rating: 4.7,
            reviewsCount: 26,
            description: "O'yin va dizayn uchun maxsus noutbuk, kuchli RTX4060 videokartasi va 165Hz ekran.",
            badge: "Mashhur"
        },
        {
            id: 7,
            title: "Simsiz quloqchin JBL Tour One M2 ANC Black",
            price: 3100000,
            oldPrice: 3500000,
            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop",
            category: "Quloqchinlar",
            rating: 4.5,
            reviewsCount: 19,
            description: "Professional True Adaptive ANC, JBL Pro Sound ovozi va 50 soatlik ish vaqti.",
            badge: "Top"
        },
        {
            id: 8,
            title: "Tashqi akkumulyator Anker PowerCore 20000mAh 22.5W",
            price: 450000,
            oldPrice: 550000,
            image: "https://images.unsplash.com/photo-1609592424109-dd773950005a?q=80&w=400&auto=format&fit=crop",
            category: "Aksessuarlar",
            rating: 4.9,
            reviewsCount: 110,
            description: "Tezkor zaryadlovchi powerbank, bir vaqtning o'zida 3ta qurilmani quvvatlash imkoniyati.",
            badge: "Xit"
        },
        {
            id: 9,
            title: "Xiaomi 14 Ultra 16/512GB White",
            price: 12500000,
            oldPrice: 14500000,
            image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop",
            category: "Smartfonlar",
            rating: 4.9,
            reviewsCount: 43,
            description: "Leica professional optikasi, 1-dyuymli asosiy sensor, 120W tezkor quvvatlash tizimi.",
            badge: "Super Kamera"
        },
        {
            id: 10,
            title: "Asus ROG Strix G16 Intel i9 16GB/1TB SSD RTX4070",
            price: 21900000,
            oldPrice: 24000000,
            image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=400&auto=format&fit=crop",
            category: "Noutbuklar",
            rating: 5.0,
            reviewsCount: 15,
            description: "Ekstremal o'yinlar uchun noutbuk, Intel i9 13-avlod va kuchli RTX 4070 videokartasi.",
            badge: "Ekstremal"
        },
        {
            id: 11,
            title: "Samsung Galaxy Watch Ultra Titanium 47mm",
            price: 8200000,
            oldPrice: 9000000,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop",
            category: "Aqlli soatlar",
            rating: 4.8,
            reviewsCount: 22,
            description: "Ekstremal sharoitlar uchun titanium korpus, 100 metrgacha suv o'tkazmaslik va 100 soatlik batareya.",
            badge: "Yangi"
        },
        {
            id: 12,
            title: "Sony WH-1000XM5 Premium ANC Headphones",
            price: 4800000,
            oldPrice: 5300000,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop",
            category: "Quloqchinlar",
            rating: 4.9,
            reviewsCount: 175,
            description: "Jahondagi eng yaxshi shovqin bekor qiluvchi quloqchinlar, 30 soatlik batareya va sensor boshqaruv.",
            badge: "Premium"
        },
        {
            id: 13,
            title: "Sandisk Extreme Portable SSD 1TB USB 3.2",
            price: 1400000,
            oldPrice: 1700000,
            image: "https://images.unsplash.com/photo-1562975079-080c354746f5?q=80&w=400&auto=format&fit=crop",
            category: "Aksessuarlar",
            rating: 4.8,
            reviewsCount: 64,
            description: "Zarbalarga va suvga chidamli, 1050MB/s tezlikka ega portativ tashqi SSD disk.",
            badge: "Tezkor"
        },
        {
            id: 14,
            title: "Apple iPad Pro M4 11\" Wi-Fi 256GB Space Black",
            price: 13900000,
            oldPrice: 15500000,
            image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400&auto=format&fit=crop",
            category: "Aksessuarlar",
            rating: 5.0,
            reviewsCount: 31,
            description: "Ultra-ingichka dizayn, inqilobiy Tandem OLED displey va eng qudratli Apple M4 chipi.",
            badge: "Top"
        },
        {
            id: 15,
            title: "Samsung Galaxy Buds3 Pro Silver",
            price: 2600000,
            oldPrice: 3000000,
            image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop",
            category: "Quloqchinlar",
            rating: 4.7,
            reviewsCount: 48,
            description: "Futuristik dizayn neon chiroqlari bilan, Hi-Fi yuqori aniqlikdagi ovoz va aqlli ANC.",
            badge: "Yangi"
        },
        {
            id: 16,
            title: "Xiaomi Mi Band 9 Active Smart Band",
            price: 490000,
            oldPrice: 590000,
            image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=400&auto=format&fit=crop",
            category: "Aqlli soatlar",
            rating: 4.6,
            reviewsCount: 150,
            description: "Yorqin AMOLED ekran, 21 kungacha batareya quvvati, 150 xildan ortiq sport rejimlari.",
            badge: "Hamyonbop"
        },
        {
            id: 17,
            title: "OnePlus 12 16/512GB Silky Black",
            price: 9500000,
            oldPrice: 11000000,
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop",
            category: "Smartfonlar",
            rating: 4.8,
            reviewsCount: 57,
            description: "Snapdragon 8 Gen 3, Hasselblad uchinchi avlod kamerasi, 100W tezkor zaryadlash.",
            badge: "Flagman"
        },
        {
            id: 18,
            title: "Logitech MX Master 3S Wireless Mouse",
            price: 1300000,
            oldPrice: 1600000,
            image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=400&auto=format&fit=crop",
            category: "Aksessuarlar",
            rating: 4.9,
            reviewsCount: 88,
            description: "Ergonomik simsiz sichqoncha, jim tugmalar va yuqori aniqlikdagi 8K DPI datchik.",
            badge: "Xit"
        }
    ];

    // ── Global Variables ──
    var products = [];
    var cart = [];
    var favorites = [];
    var activeCategoryFilter = "Hammasi";
    var searchQuery = "";
    var isCatalogOpen = false;
    var currentImageData = '';
    var activeQVProduct = null; // Currently viewed product in Quick View

    // ── Load Local User States (Cart & Favorites) ──
    try {
        var savedCart = localStorage.getItem('techCart');
        if (savedCart) cart = JSON.parse(savedCart);

        var savedFavs = localStorage.getItem('techFavorites');
        if (savedFavs) favorites = JSON.parse(savedFavs);
    } catch(e) {}

    function saveCart() {
        try { localStorage.setItem('techCart', JSON.stringify(cart)); } catch(e) {}
        updateBadges();
    }

    function saveFavorites() {
        try { localStorage.setItem('techFavorites', JSON.stringify(favorites)); } catch(e) {}
        updateBadges();
    }

    // ── Multi-Environment Fetch (Python API / Local Storage Fallback) ──
    async function fetchProducts() {
        var isLocalFile = window.location.protocol === 'file:';
        
        if (isLocalFile) {
            console.log("file:// protokoli aniqlandi, LocalStorage ma'lumotlaridan foydalaniladi.");
            loadLocalProducts();
        } else {
            try {
                var response = await fetch('/api/products');
                if (response.ok) {
                    products = await response.json();
                } else {
                    console.warn("API xatolik berdi, LocalStorage yuklanmoqda.");
                    loadLocalProducts();
                }
            } catch(e) {
                console.warn("API ulanish xatosi, LocalStorage yuklanmoqda.");
                loadLocalProducts();
            }
        }
        
        renderProducts();
        renderAdminProductList();
        updateBadges();
    }

    function loadLocalProducts() {
        try {
            var saved = localStorage.getItem('techProducts');
            if (saved) {
                products = JSON.parse(saved);
            } else {
                products = JSON.parse(JSON.stringify(defaultProducts));
                localStorage.setItem('techProducts', JSON.stringify(products));
            }
        } catch(e) {
            products = JSON.parse(JSON.stringify(defaultProducts));
        }
    }

    // ── 50x Neon Flying Toast System ──
    function showToast(message, type) {
        type = type || 'success';
        var container = document.getElementById('toastContainer');
        if (!container) return;

        var toast = document.createElement('div');
        toast.className = 'toast ' + type;
        
        var icon = 'fa-check-circle';
        if (type === 'info') icon = 'fa-info-circle';
        if (type === 'warning') icon = 'fa-exclamation-triangle';

        toast.innerHTML = 
            '<i class="fas ' + icon + '"></i>' +
            '<span>' + message + '</span>' +
            '<div class="toast-progress"></div>';

        container.appendChild(toast);

        // Slide in
        setTimeout(function() {
            toast.classList.add('show');
        }, 50);

        // Progress bar erase
        var progress = toast.querySelector('.toast-progress');
        progress.style.transition = 'width 3.5s linear';
        progress.style.width = '0%';

        // Slide out and remove
        setTimeout(function() {
            toast.classList.remove('show');
            setTimeout(function() {
                toast.remove();
            }, 400);
        }, 3500);
    }

    // ── Theme Switcher ──
    function setupTheme() {
        var themeToggle = document.getElementById('themeToggleBtn');
        if (!themeToggle) return;

        var currentTheme = localStorage.getItem('techTheme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);

        themeToggle.addEventListener('click', function() {
            var newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('techTheme', newTheme);
            updateThemeIcon(newTheme);
            showToast("Mavzu o'zgartirildi: " + (newTheme === 'dark' ? 'Qorong\'u' : 'Yorug\''), 'info');
        });
    }

    function updateThemeIcon(theme) {
        var icon = document.querySelector('#themeToggleBtn i');
        if (!icon) return;
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
            document.querySelector('#themeToggleBtn').title = 'Yorug\' rejim';
        } else {
            icon.className = 'fas fa-moon';
            document.querySelector('#themeToggleBtn').title = 'Qorong\'u rejim';
        }
    }

    // ── Dynamic Badges Updater ──
    function updateBadges() {
        var cartCount = cart.reduce(function(acc, item) { return acc + item.quantity; }, 0);
        var favCount = favorites.length;

        var cartBadge = document.getElementById('cartCount');
        var favBadge = document.getElementById('favCount');
        if (cartBadge) cartBadge.textContent = cartCount;
        if (favBadge) favBadge.textContent = favCount;

        var mCart = document.getElementById('mobileCartCount');
        var mFav = document.getElementById('mobileFavCount');
        if (mCart) mCart.textContent = cartCount;
        if (mFav) mFav.textContent = favCount;
    }

    // ── Mega Menu Catalog ──
    function setupCatalogMenu() {
        var catList = document.getElementById('catalogCategories');
        var subPanel = document.getElementById('catalogSubcategories');
        if (!catList || !subPanel) return;

        catList.innerHTML = '';
        subPanel.innerHTML = '';

        categoriesData.forEach(function(cat, index) {
            var catItem = document.createElement('div');
            catItem.className = 'catalog-category-item' + (index === 0 ? ' active' : '');
            catItem.innerHTML = '<i class="' + cat.icon + '"></i><span>' + cat.name + '</span>';
            
            var subWrapper = document.createElement('div');
            subWrapper.className = 'catalog-subcategories-group' + (index === 0 ? ' active' : '');
            subWrapper.style.display = index === 0 ? 'block' : 'none';

            cat.subs.forEach(function(subGroup) {
                var groupDiv = document.createElement('div');
                groupDiv.className = 'subcategory-group';
                
                var title = document.createElement('h4');
                title.className = 'subcategory-title';
                title.textContent = subGroup.title;
                title.addEventListener('click', function() {
                    activeCategoryFilter = cat.name;
                    closeCatalog();
                    renderCategoryTabs();
                    triggerSkeletonLoader();
                });

                var list = document.createElement('ul');
                list.className = 'subcategory-list';

                subGroup.items.forEach(function(item) {
                    var li = document.createElement('li');
                    var link = document.createElement('a');
                    link.href = '#products';
                    link.className = 'subcategory-link';
                    link.textContent = item;
                    link.addEventListener('click', function(e) {
                        e.preventDefault();
                        searchQuery = item;
                        document.getElementById('searchInput').value = item;
                        closeCatalog();
                        triggerSkeletonLoader();
                    });
                    li.appendChild(link);
                    list.appendChild(li);
                });

                groupDiv.appendChild(title);
                groupDiv.appendChild(list);
                subWrapper.appendChild(groupDiv);
            });

            catList.appendChild(catItem);
            subPanel.appendChild(subWrapper);

            catItem.addEventListener('mouseenter', function() {
                document.querySelectorAll('.catalog-category-item').forEach(function(el) { el.classList.remove('active'); });
                document.querySelectorAll('.catalog-subcategories-group').forEach(function(el) {
                    el.classList.remove('active');
                    el.style.display = 'none';
                });

                catItem.classList.add('active');
                subWrapper.classList.add('active');
                subWrapper.style.display = 'block';
            });
        });
    }

    // Render popular categories circular items
    function renderPopularCategories() {
        var grid = document.getElementById('categoriesGrid');
        if (!grid) return;
        grid.innerHTML = '';

        categoriesData.forEach(function(cat) {
            var card = document.createElement('div');
            card.className = 'category-card';
            card.innerHTML = 
                '<div class="category-icon-wrapper">' +
                    '<i class="' + cat.icon + '"></i>' +
                '</div>' +
                '<span>' + cat.name + '</span>';

            card.addEventListener('click', function() {
                activeCategoryFilter = cat.name;
                renderCategoryTabs();
                triggerSkeletonLoader();
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            });
            grid.appendChild(card);
        });
    }

    // Render Category Filter Tabs
    function renderCategoryTabs() {
        var container = document.getElementById('categoryTabsContainer');
        if (!container) return;
        container.innerHTML = '';

        var list = ["Hammasi", "Smartfonlar", "Noutbuklar", "Televizorlar", "Kiyim-kechak", "Maktab formasi", "Avto mahsulotlar", "Quloqchinlar", "Aqlli soatlar", "Aksessuarlar"];
        list.forEach(function(tabName) {
            var tab = document.createElement('button');
            tab.className = 'category-tab' + (activeCategoryFilter === tabName ? ' active' : '');
            tab.textContent = tabName;
            tab.addEventListener('click', function() {
                activeCategoryFilter = tabName;
                renderCategoryTabs();
                triggerSkeletonLoader();
            });
            container.appendChild(tab);
        });
    }

    // ── 50x Shimmer Skeleton Loading Effect ──
    function triggerSkeletonLoader() {
        var grid = document.getElementById('productGrid');
        if (!grid) return;

        grid.innerHTML = '';
        grid.style.display = 'grid';

        // Add 4 modern skeleton cards
        for (var i = 0; i < 4; i++) {
            var skel = document.createElement('div');
            skel.className = 'skeleton-card';
            skel.innerHTML = 
                '<div class="shimmer-item shimmer-media"></div>' +
                '<div class="shimmer-item shimmer-text-sm"></div>' +
                '<div class="shimmer-item shimmer-text-md"></div>' +
                '<div class="shimmer-item shimmer-badge"></div>' +
                '<div class="shimmer-footer">' +
                    '<div class="shimmer-item shimmer-price"></div>' +
                    '<div class="shimmer-item shimmer-circle"></div>' +
                '</div>';
            grid.appendChild(skel);
        }

        // Shimmer for 450ms then silliq render products
        setTimeout(renderProducts, 450);
    }

    // ── Render Products Catalog ──
    function renderProducts() {
        var grid = document.getElementById('productGrid');
        if (!grid) return;
        grid.innerHTML = '';

        var filtered = products.filter(function(p) {
            var matchCategory = (activeCategoryFilter === "Hammasi" || p.category === activeCategoryFilter);
            var matchSearch = true;
            if (searchQuery) {
                var q = searchQuery.toLowerCase();
                var titleMatch = p.title && p.title.toLowerCase().indexOf(q) !== -1;
                var descMatch = p.description && p.description.toLowerCase().indexOf(q) !== -1;
                var catMatch = p.category && p.category.toLowerCase().indexOf(q) !== -1;
                matchSearch = titleMatch || descMatch || catMatch;
            }
            return matchCategory && matchSearch;
        });

        if (filtered.length === 0) {
            grid.style.display = 'block';
            grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-muted);"><i class="fas fa-search" style="font-size:3.5rem;margin-bottom:15px;color:var(--border-color);"></i><p style="font-weight:600;">Mahsulotlar topilmadi. Boshqa kalit so\'zlar bilan qidirib ko\'ring.</p></div>';
            return;
        } else {
            grid.style.display = 'grid';
        }

        filtered.forEach(function(p) {
            var card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-id', p.id);

            var badgeHTML = p.badge ? '<span class="product-badge">' + p.badge + '</span>' : '';
            var ratingVal = p.rating || 5.0;
            var reviewsVal = p.reviewsCount || 10;
            
            var ratingHTML = '<div class="product-rating"><i class="fas fa-star"></i> <span>' + ratingVal.toFixed(1) + '</span> <span class="rating-count">(' + reviewsVal + ' sharh)</span></div>';

            var priceFormatted = Number(p.price).toLocaleString('uz-UZ') + " so'm";
            var oldPriceFormatted = p.oldPrice ? Number(p.oldPrice).toLocaleString('uz-UZ') + " so'm" : '';
            var oldPriceHTML = p.oldPrice ? '<span class="old-price">' + oldPriceFormatted + '</span>' : '<span class="old-price"></span>';

            var monthlyInst = Math.round(p.price / 12);
            var instFormatted = Number(monthlyInst).toLocaleString('uz-UZ') + " so'm/oy";

            var isFav = favorites.indexOf(p.id) !== -1;
            var favIcon = isFav ? 'fas fa-heart' : 'far fa-heart';

            card.innerHTML = 
                '<div class="product-card-media">' +
                    badgeHTML +
                    '<button class="favorite-toggle-btn ' + (isFav ? 'active' : '') + '" title="Saralanganlarga qo\'shish" data-fav-id="' + p.id + '">' +
                        '<i class="' + favIcon + '"></i>' +
                    '</button>' +
                    '<img src="' + p.image + '" alt="' + p.title + '" loading="lazy">' +
                '</div>' +
                '<div class="product-card-body">' +
                    ratingHTML +
                    '<h4 class="product-title" title="' + p.title + '">' + p.title + '</h4>' +
                    '<div class="installment-badge">' + instFormatted + ' (12 oy)</div>' +
                    '<div class="product-card-footer">' +
                        '<div class="price-group">' +
                            oldPriceHTML +
                            '<span class="current-price">' + priceFormatted + '</span>' +
                        '</div>' +
                        '<button class="add-to-cart-btn" title="Savatga qo\'shish" data-cart-id="' + p.id + '">' +
                            '<i class="fas fa-shopping-cart"></i>' +
                        '</button>' +
                    '</div>' +
                '</div>';

            // Click card body triggers gorgeous 50x Quick View Modal (excluding buttons)
            card.addEventListener('click', function(e) {
                if (e.target.closest('.favorite-toggle-btn') || e.target.closest('.add-to-cart-btn')) return;
                openQuickView(p);
            });

            grid.appendChild(card);
        });

        // Add Favorites Toggle Action listeners
        grid.querySelectorAll('.favorite-toggle-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var id = Number(this.getAttribute('data-fav-id'));
                toggleFavorite(id, this);
            });
        });

        // Add Cart Click listeners (Fly-to-Cart animation + Neon Toast)
        grid.querySelectorAll('.add-to-cart-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var id = Number(this.getAttribute('data-cart-id'));
                var card = this.closest('.product-card');
                var img = card.querySelector('.product-card-media img');
                
                triggerFlyToCartAnimation(img, function() {
                    addToCart(id);
                });
            });
        });
    }

    // ── 50x Interactive Quick View Modal & Kalkulyator ──
    function openQuickView(product) {
        activeQVProduct = product;
        
        var modal = document.getElementById('quickViewModal');
        var overlay = document.getElementById('quickViewOverlay');
        if (!modal || !overlay) return;

        // Populate details
        document.getElementById('qvImage').src = product.image;
        document.getElementById('qvImage').alt = product.title;
        document.getElementById('qvTitle').textContent = product.title;
        document.getElementById('qvDesc').textContent = product.description || "Mahsulot haqida ma'lumot mavjud emas.";
        document.getElementById('qvPrice').textContent = Number(product.price).toLocaleString('uz-UZ') + " so'm";
        
        var badge = document.getElementById('qvBadge');
        if (product.badge) {
            badge.style.display = 'block';
            badge.textContent = product.badge;
        } else {
            badge.style.display = 'none';
        }

        var oldPriceEl = document.getElementById('qvOldPrice');
        if (product.oldPrice) {
            oldPriceEl.style.display = 'block';
            oldPriceEl.textContent = Number(product.oldPrice).toLocaleString('uz-UZ') + " so'm";
        } else {
            oldPriceEl.style.display = 'none';
        }

        // Rating
        var ratingRow = document.getElementById('qvRatingRow');
        var ratingVal = product.rating || 5.0;
        var reviewsVal = product.reviewsCount || 10;
        ratingRow.innerHTML = '<i class="fas fa-star"></i> <strong>' + ratingVal.toFixed(1) + '</strong> <span>(' + reviewsVal + ' sharh)</span>';

        // Favorite Button status
        var favBtn = document.getElementById('qvToggleFavBtn');
        var isFav = favorites.indexOf(product.id) !== -1;
        if (isFav) {
            favBtn.className = 'qv-btn-fav active';
            favBtn.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            favBtn.className = 'qv-btn-fav';
            favBtn.innerHTML = '<i class="far fa-heart"></i>';
        }

        // Setup installment slider
        var slider = document.getElementById('qvInstallmentSlider');
        slider.value = 12; // default 12 months
        updateQuickViewInstallment();

        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    }

    function closeQuickView() {
        var overlay = document.getElementById('quickViewOverlay');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scrolling
        activeQVProduct = null;
    }

    function updateQuickViewInstallment() {
        if (!activeQVProduct) return;
        var slider = document.getElementById('qvInstallmentSlider');
        var term = Number(slider.value);
        
        // Calculate monthly installment with 0% extra
        var costPerMonth = Math.round(activeQVProduct.price / term);
        
        document.getElementById('qvTermLabel').textContent = term + " oy";
        document.getElementById('qvCalculatedCost').textContent = costPerMonth.toLocaleString('uz-UZ') + " so'm/oy";
    }

    // Bind Quick View Calculator Slider
    var qvSlider = document.getElementById('qvInstallmentSlider');
    if (qvSlider) {
        qvSlider.addEventListener('input', updateQuickViewInstallment);
    }

    // Bind Quick View Actions
    var qvCartBtn = document.getElementById('qvAddToCartBtn');
    if (qvCartBtn) {
        qvCartBtn.addEventListener('click', function() {
            if (!activeQVProduct) return;
            var img = document.getElementById('qvImage');
            
            triggerFlyToCartAnimation(img, function() {
                addToCart(activeQVProduct.id);
                closeQuickView();
            });
        });
    }

    var qvFavBtn = document.getElementById('qvToggleFavBtn');
    if (qvFavBtn) {
        qvFavBtn.addEventListener('click', function() {
            if (!activeQVProduct) return;
            toggleFavorite(activeQVProduct.id, null);
            // Toggle view in modal
            var isFav = favorites.indexOf(activeQVProduct.id) !== -1;
            if (isFav) {
                qvFavBtn.className = 'qv-btn-fav active';
                qvFavBtn.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                qvFavBtn.className = 'qv-btn-fav';
                qvFavBtn.innerHTML = '<i class="far fa-heart"></i>';
            }
            // Sync with parent grid
            renderProducts();
        });
    }

    var qvCloseBtn = document.getElementById('qvCloseBtn');
    if (qvCloseBtn) qvCloseBtn.addEventListener('click', closeQuickView);
    var qvCloseBtn2 = document.getElementById('quickViewCloseBtn');
    if (qvCloseBtn2) qvCloseBtn2.addEventListener('click', closeQuickView);
    
    var qvOverlay = document.getElementById('quickViewOverlay');
    if (qvOverlay) {
        qvOverlay.addEventListener('click', function(e) {
            if (e.target === qvOverlay) closeQuickView();
        });
    }

    // ── 10x Fly-to-Cart Dynamic Animation ──
    function triggerFlyToCartAnimation(imgElement, callback) {
        if (!imgElement) {
            callback();
            return;
        }

        var flyContainer = document.getElementById('flyHelperContainer');
        var targetIcon = document.getElementById('cartTriggerBtn');
        
        if (window.innerWidth <= 768) {
            targetIcon = document.getElementById('mobileCartBtn');
        }

        if (!flyContainer || !targetIcon) {
            callback();
            return;
        }

        var rectStart = imgElement.getBoundingClientRect();
        var rectEnd = targetIcon.getBoundingClientRect();

        var clone = document.createElement('img');
        clone.src = imgElement.src;
        clone.className = 'fly-item';
        clone.style.width = rectStart.width + 'px';
        clone.style.height = rectStart.height + 'px';
        clone.style.top = rectStart.top + 'px';
        clone.style.left = rectStart.left + 'px';

        flyContainer.appendChild(clone);

        setTimeout(function() {
            clone.style.width = '24px';
            clone.style.height = '24px';
            clone.style.top = (rectEnd.top + (rectEnd.height / 2) - 12) + 'px';
            clone.style.left = (rectEnd.left + (rectEnd.width / 2) - 12) + 'px';
            clone.style.opacity = '0.1';
            clone.style.transform = 'rotate(720deg)';
        }, 30);

        var called = false;
        clone.addEventListener('transitionend', function() {
            if (called) return;
            called = true;
            clone.remove();
            targetIcon.classList.add('pulse-animation');
            setTimeout(function() { targetIcon.classList.remove('pulse-animation'); }, 400);
            callback();
        });
    }

    // ── Cart Drawer & Actions ──
    function addToCart(id) {
        var found = cart.find(function(item) { return item.id === id; });
        var p = products.find(function(prod) { return prod.id === id; });
        var title = p ? p.title : "Mahsulot";

        if (found) {
            found.quantity += 1;
        } else {
            cart.push({ id: id, quantity: 1 });
        }
        saveCart();
        
        // Custom neon toast alert
        showToast(title + " savatga muvaffaqiyatli qo'shildi!", 'success');
        
        openDrawer('cartDrawer');
        renderCartDrawer();
    }

    function toggleFavorite(id, element) {
        var index = favorites.indexOf(id);
        var p = products.find(function(prod) { return prod.id === id; });
        var title = p ? p.title : "Mahsulot";

        if (index === -1) {
            favorites.push(id);
            if (element) {
                element.classList.add('active');
                element.querySelector('i').className = 'fas fa-heart';
            }
            showToast(title + " sevimlilarga qo'shildi!", 'info');
        } else {
            favorites.splice(index, 1);
            if (element) {
                element.classList.remove('active');
                element.querySelector('i').className = 'far fa-heart';
            }
            showToast(title + " sevimlilardan olib tashlandi.", 'info');
        }
        saveFavorites();
        if (document.getElementById('favDrawer').classList.contains('active')) {
            renderFavoritesDrawer();
        }
    }

    function renderCartDrawer() {
        var body = document.getElementById('cartDrawerBody');
        var footer = document.getElementById('cartDrawerFooter');
        if (!body || !footer) return;

        body.innerHTML = '';

        if (cart.length === 0) {
            body.innerHTML = '<div class="empty-drawer"><i class="far fa-shopping-bag"></i><p>Sizning savatingiz bo\'sh</p><a href="#products" class="slide-btn" onclick="closeAllDrawers()" style="padding:10px 20px; font-size:0.85rem;">Xarid qilish</a></div>';
            footer.style.display = 'none';
            document.getElementById('cartTotalSum').textContent = "0 so'm";
            return;
        }

        footer.style.display = 'block';
        var totalSum = 0;

        cart.forEach(function(item) {
            var p = products.find(function(prod) { return prod.id === item.id; });
            if (!p) return;

            var itemSum = p.price * item.quantity;
            totalSum += itemSum;

            var cartDiv = document.createElement('div');
            cartDiv.className = 'cart-item';
            cartDiv.innerHTML = 
                '<img src="' + p.image + '" alt="' + p.title + '" class="cart-item-img">' +
                '<div class="cart-item-info">' +
                    '<h4 class="cart-item-title">' + p.title + '</h4>' +
                    '<div class="cart-item-price">' + p.price.toLocaleString('uz-UZ') + " so'm</div>" +
                    '<div class="cart-item-actions">' +
                        '<div class="quantity-control">' +
                            '<button class="qty-btn dec-qty" data-cart-id="' + p.id + '">-</button>' +
                            '<span class="qty-val">' + item.quantity + '</span>' +
                            '<button class="qty-btn inc-qty" data-cart-id="' + p.id + '">+</button>' +
                        '</div>' +
                        '<button class="remove-cart-item" data-cart-id="' + p.id + '"><i class="far fa-trash-alt"></i></button>' +
                    '</div>' +
                '</div>';

            body.appendChild(cartDiv);
        });

        document.getElementById('cartTotalSum').textContent = totalSum.toLocaleString('uz-UZ') + " so'm";

        // Bind events inside cart drawer
        body.querySelectorAll('.dec-qty').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = Number(this.getAttribute('data-cart-id'));
                var found = cart.find(function(item) { return item.id === id; });
                if (found) {
                    found.quantity -= 1;
                    if (found.quantity <= 0) {
                        cart = cart.filter(function(item) { return item.id !== id; });
                    }
                    saveCart();
                    renderCartDrawer();
                }
            });
        });

        body.querySelectorAll('.inc-qty').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = Number(this.getAttribute('data-cart-id'));
                var found = cart.find(function(item) { return item.id === id; });
                if (found) {
                    found.quantity += 1;
                    saveCart();
                    renderCartDrawer();
                }
            });
        });

        body.querySelectorAll('.remove-cart-item').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = Number(this.getAttribute('data-cart-id'));
                cart = cart.filter(function(item) { return item.id !== id; });
                saveCart();
                renderCartDrawer();
                showToast("Mahsulot savatdan o'chirildi.", 'warning');
            });
        });
    }

    function renderFavoritesDrawer() {
        var body = document.getElementById('favDrawerBody');
        if (!body) return;

        body.innerHTML = '';

        if (favorites.length === 0) {
            body.innerHTML = '<div class="empty-drawer"><i class="far fa-heart"></i><p>Saralangan mahsulotlar yo\'q</p></div>';
            return;
        }

        favorites.forEach(function(favId) {
            var p = products.find(function(prod) { return prod.id === favId; });
            if (!p) return;

            var favDiv = document.createElement('div');
            favDiv.className = 'cart-item';
            favDiv.innerHTML = 
                '<img src="' + p.image + '" alt="' + p.title + '" class="cart-item-img">' +
                '<div class="cart-item-info">' +
                    '<h4 class="cart-item-title">' + p.title + '</h4>' +
                    '<div class="cart-item-price">' + p.price.toLocaleString('uz-UZ') + " so'm</div>" +
                    '<div class="cart-item-actions" style="margin-top:8px;">' +
                        '<button class="checkout-btn add-from-fav" data-fav-id="' + p.id + '" style="padding:5px 12px;font-size:0.75rem;width:auto;border-radius:6px;height:auto;"><i class="fas fa-shopping-cart"></i> Savatga</button>' +
                        '<button class="remove-cart-item remove-fav-item" data-fav-id="' + p.id + '"><i class="far fa-trash-alt"></i></button>' +
                    '</div>' +
                '</div>';

            body.appendChild(favDiv);
        });

        body.querySelectorAll('.add-from-fav').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = Number(this.getAttribute('data-fav-id'));
                addToCart(id);
            });
        });

        body.querySelectorAll('.remove-fav-item').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = Number(this.getAttribute('data-fav-id'));
                toggleFavorite(id, null);
                renderFavoritesDrawer();
                renderProducts(); // Refresh parent stars
            });
        });
    }

    // ── Drawers UI handling ──
    function openDrawer(id) {
        closeAllDrawers();
        var drawer = document.getElementById(id);
        var overlay = document.getElementById('overlayBackdrop');
        if (drawer && overlay) {
            drawer.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeAllDrawers() {
        document.querySelectorAll('.drawer').forEach(function(dr) {
            dr.classList.remove('active');
        });
        var overlay = document.getElementById('overlayBackdrop');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    window.closeAllDrawers = closeAllDrawers;

    function toggleCatalog() {
        var menu = document.getElementById('catalogMenu');
        var btn = document.getElementById('catalogTriggerBtn');
        var overlay = document.getElementById('overlayBackdrop');
        
        if (!menu || !btn || !overlay) return;

        if (isCatalogOpen) {
            closeCatalog();
        } else {
            menu.style.display = 'block';
            setTimeout(function() {
                menu.classList.add('active');
                btn.classList.add('active');
                overlay.classList.add('active');
            }, 10);
            isCatalogOpen = true;
        }
    }

    function closeCatalog() {
        var menu = document.getElementById('catalogMenu');
        var btn = document.getElementById('catalogTriggerBtn');
        var overlay = document.getElementById('overlayBackdrop');
        
        if (!menu || !btn || !overlay) return;

        menu.classList.remove('active');
        btn.classList.remove('active');
        overlay.classList.remove('active');
        setTimeout(function() {
            menu.style.display = 'none';
        }, 300);
        isCatalogOpen = false;
    }

    // ── Search & Live Autocomplete Suggestions ──
    function triggerSearch() {
        var input = document.getElementById('searchInput');
        var val = input ? input.value.trim() : '';
        
        // Secret admin access: type 'Ctrl + Alt + Shift' in search and press Enter
        if (val === 'Ctrl + Alt + Shift') {
            if (input) input.value = '';
            localStorage.setItem('techAdminLoggedIn', 'true');
            localStorage.setItem('techAdminUser', 'Admin');
            window.location.href = 'admin.html';
            return;
        }

        // Secret creator access: type 'Temurbek'
        if (val.toLowerCase() === 'temurbek') {
            if (input) input.value = '';
            window.location.href = 'creator.html';
            return;
        }
        
        searchQuery = val;
        closeSuggestions();
        triggerSkeletonLoader();
    }

    function setupSuggestions() {
        var searchInput = document.getElementById('searchInput');
        var suggestionsBox = document.getElementById('searchSuggestions');
        var list = document.getElementById('suggestionsList');

        if (!searchInput || !suggestionsBox || !list) return;

        // Show/hide suggestions popup
        searchInput.addEventListener('focus', function() {
            var val = this.value.trim();
            renderSuggestions(val);
            suggestionsBox.style.display = 'block';
        });

        searchInput.addEventListener('input', function() {
            var val = this.value.trim();
            renderSuggestions(val);
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-container')) {
                closeSuggestions();
            }
        });

        // Tags shortcut search click
        document.querySelectorAll('.tag-item').forEach(function(tag) {
            tag.addEventListener('click', function() {
                var text = this.textContent;
                searchInput.value = text;
                searchQuery = text;
                closeSuggestions();
                triggerSkeletonLoader();
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            });
        });
    }

    function renderSuggestions(val) {
        var list = document.getElementById('suggestionsList');
        if (!list) return;
        list.innerHTML = '';

        if (!val) {
            list.innerHTML = '<div style="font-size:0.8rem;color:var(--text-muted);text-align:center;padding:10px 0;">Qidirmoqchi bo\'lgan mahsulotni yozing...</div>';
            return;
        }

        var matched = products.filter(function(p) {
            return p.title && p.title.toLowerCase().indexOf(val.toLowerCase()) !== -1;
        }).slice(0, 5); // limit to 5

        if (matched.length === 0) {
            list.innerHTML = '<div style="font-size:0.8rem;color:var(--text-muted);text-align:center;padding:10px 0;">Mos keladigan tovar topilmadi.</div>';
            return;
        }

        matched.forEach(function(p) {
            var row = document.createElement('a');
            row.href = '#products';
            row.className = 'suggestion-row';
            row.innerHTML = 
                '<img src="' + p.image + '" alt="' + p.title + '">' +
                '<span>' + p.title + '</span>';
            
            row.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('searchInput').value = p.title;
                searchQuery = p.title;
                closeSuggestions();
                triggerSkeletonLoader();
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            });
            list.appendChild(row);
        });
    }

    function closeSuggestions() {
        var box = document.getElementById('searchSuggestions');
        if (box) box.style.display = 'none';
    }

    // ── Banner Carousel Slider ──
    function setupCarousel() {
        var track = document.getElementById('carouselTrack');
        var slides = document.querySelectorAll('.carousel-slide');
        var dotsContainer = document.getElementById('carouselDots');
        var nextBtn = document.getElementById('carouselNextBtn');
        var prevBtn = document.getElementById('carouselPrevBtn');

        if (!track || slides.length === 0) return;

        var currentIndex = 0;
        var slideCount = slides.length;
        var autoPlayInterval;

        // Render dots
        dotsContainer.innerHTML = '';
        slides.forEach(function(_, i) {
            var dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', function() {
                goToSlide(i);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });

        function updateSlider() {
            track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
            // update dots
            document.querySelectorAll('.carousel-dot').forEach(function(dot, i) {
                if (i === currentIndex) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            if (currentIndex >= slideCount) currentIndex = 0;
            if (currentIndex < 0) currentIndex = slideCount - 1;
            updateSlider();
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                goToSlide(currentIndex + 1);
                resetAutoplay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                goToSlide(currentIndex - 1);
                resetAutoplay();
            });
        }

        function startAutoplay() {
            autoPlayInterval = setInterval(function() {
                goToSlide(currentIndex + 1);
            }, 6000);
        }

        function resetAutoplay() {
            clearInterval(autoPlayInterval);
            startAutoplay();
        }

        startAutoplay();
    }

    // ── Authentication & Admin Panel Redesigned Actions ──
    function showLogin() {
        window.location.href = 'login.html';
    }

    function closeLogin() {
        // Do nothing, handled by redirect
    }

    function showAdmin() {
        window.location.href = 'admin.html';
    }

    function closeAdmin() {
        window.location.href = 'index.html';
    }

    // Traditional form login fallback (kept for DOM robustness, though not utilized since we redirect)
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var u = document.getElementById('loginUser').value.trim();
            var p = document.getElementById('loginPass').value.trim();
            var err = document.getElementById('loginError');

            if (u === 'temurbek?' && p === '2011') {
                err.style.display = 'none';
                showToast("Muvaffaqiyatli kirildi! Xush kelibsiz admin.", 'success');
                showAdmin();
            } else {
                err.textContent = "Login yoki parol noto'g'ri!";
                err.style.display = 'block';
                showToast("Kirish muvaffaqiyatsiz bo'ldi.", 'warning');
            }
        });
    }

    var loginCloseBtn = document.getElementById('loginCloseBtn');
    var adminCloseBtn = document.getElementById('adminCloseBtn');
    var logoutBtn = document.getElementById('logoutBtn');

    if (loginCloseBtn) loginCloseBtn.addEventListener('click', closeLogin);
    if (adminCloseBtn) adminCloseBtn.addEventListener('click', closeAdmin);
    if (logoutBtn) logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('techAdminLoggedIn');
        localStorage.removeItem('techAdminUser');
        closeAdmin();
        showToast("Tizimdan chiqildi.", 'info');
    });

    // Handle Admin Add Product Image selection and Preview
    var fileInput = document.getElementById('pImage');
    var uploadArea = document.getElementById('imgUploadArea');
    var previewImg = document.getElementById('previewImg');

    if (fileInput && uploadArea && previewImg) {
        uploadArea.addEventListener('click', function() {
            fileInput.click();
        });

        fileInput.addEventListener('change', function() {
            var file = this.files[0];
            if (!file) return;

            if (file.size > 50 * 1024 * 1024) {
                showToast("Rasm hajmi 50MB dan kichik bo'lishi kerak!", 'warning');
                this.value = '';
                return;
            }

            var reader = new FileReader();
            reader.onload = function(ev) {
                currentImageData = ev.target.result;
                previewImg.src = currentImageData;
                previewImg.style.display = 'block';
                uploadArea.classList.add('has-image');
            };
            reader.readAsDataURL(file);
        });
    }

    function resetImagePreview() {
        currentImageData = '';
        if (previewImg) {
            previewImg.src = '';
            previewImg.style.display = 'none';
        }
        if (uploadArea) uploadArea.classList.remove('has-image');
        if (fileInput) fileInput.value = '';
    }

    // ── Server-Side POST API / LocalStorage Product Add ──
    var adminForm = document.getElementById('adminForm');
    if (adminForm) {
        adminForm.addEventListener('submit', async function(e) {
            e.preventDefault();

        var name = document.getElementById('pName').value.trim();
        var category = document.getElementById('pCategory').value;
        var price = document.getElementById('pPrice').value.trim();
        var oldPrice = document.getElementById('pOldPrice').value.trim();
        var desc = document.getElementById('pDesc').value.trim();

        if (!name || !price) {
            showToast("Nomi va narxini to'g'ri kiriting!", 'warning');
            return;
        }

        if (!currentImageData) {
            showToast("Iltimos, mahsulot rasmini yuklang!", 'warning');
            return;
        }

        var newP = {
            id: Date.now(),
            title: name,
            category: category,
            price: Number(price),
            oldPrice: oldPrice ? Number(oldPrice) : null,
            image: currentImageData,
            description: desc,
            rating: 5.0,
            reviewsCount: 1,
            badge: "Yangi"
        };

        var isLocalFile = window.location.protocol === 'file:';

        if (isLocalFile) {
            // Local fallback logic
            products.push(newP);
            try {
                localStorage.setItem('techProducts', JSON.stringify(products));
            } catch(ex) {}
            showToast("Yangi mahsulot LocalStorage-ga muvaffaqiyatli saqlanib qo'shildi!", 'success');
            document.getElementById('adminForm').reset();
            resetImagePreview();
            fetchProducts();
        } else {
            // Live backend logic
            try {
                var response = await fetch('/api/products', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newP)
                });

                if (response.ok) {
                    showToast("Mahsulot serverga muvaffaqiyatli qo'shildi!", 'success');
                    document.getElementById('adminForm').reset();
                    resetImagePreview();
                    await fetchProducts();
                } else {
                    showToast("Mahsulot qo'shishda xatolik yuz berdi.", 'warning');
                }
            } catch(e) {
                console.error("Post call failed:", e);
                showToast("Server ulanish xatosi.", 'warning');
            }
        }
        });
    }

    // Render list of products in admin dashboard for deletion
    function renderAdminProductList() {
        var list = document.getElementById('adminProductList');
        if (!list) return;

        list.innerHTML = '';

        if (products.length === 0) {
            list.innerHTML = '<div style="font-size:0.85rem;color:var(--text-muted);text-align:center;padding:10px 0;">Mahsulotlar yo\'q.</div>';
            return;
        }

        products.forEach(function(p) {
            var row = document.createElement('div');
            row.style.display = 'flex';
            row.style.alignItems = 'center';
            row.style.justifyContent = 'space-between';
            row.style.padding = '8px 0';
            row.style.borderBottom = '1px solid var(--border-color)';
            
            row.innerHTML = 
                '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
                    '<img src="' + p.image + '" style="width:36px;height:36px;object-fit:contain;background:white;padding:2px;border:1px solid var(--border-color);border-radius:4px;">' +
                    '<div style="min-width:0;">' +
                        '<h5 style="font-size:0.85rem;font-weight:700;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + p.title + '</h5>' +
                        '<span style="font-size:0.75rem;color:var(--text-muted);">' + p.price.toLocaleString('uz-UZ') + " so'm</span>" +
                    '</div>' +
                '</div>' +
                '<button onclick="deleteProduct(' + p.id + ')" class="remove-cart-item" style="padding:6px;"><i class="far fa-trash-alt"></i></button>';

            list.appendChild(row);
        });
    }

    // Server-side / LocalStorage product deletion
    window.deleteProduct = async function(id) {
        if (confirm("Ushbu mahsulotni o'chirib tashlamoqchimisiz?")) {
            var isLocalFile = window.location.protocol === 'file:';

            if (isLocalFile) {
                products = products.filter(function(p) { return p.id !== id; });
                try {
                    localStorage.setItem('techProducts', JSON.stringify(products));
                } catch(ex) {}
                // Clean up cart/favorites as well
                cart = cart.filter(function(item) { return item.id !== id; });
                favorites = favorites.filter(function(fId) { return fId !== id; });
                saveCart();
                saveFavorites();
                showToast("Mahsulot LocalStorage-dan o'chirildi.", 'warning');
                fetchProducts();
            } else {
                try {
                    var response = await fetch('/api/products?id=' + id, {
                        method: 'DELETE'
                    });

                    if (response.ok) {
                        showToast("Mahsulot serverdan muvaffaqiyatli o'chirildi!", 'success');
                        cart = cart.filter(function(item) { return item.id !== id; });
                        favorites = favorites.filter(function(fId) { return fId !== id; });
                        saveCart();
                        saveFavorites();
                        await fetchProducts();
                    } else {
                        showToast("Mahsulotni o'chirishda xatolik yuz berdi.", 'warning');
                    }
                } catch(e) {
                    console.error("Delete failed:", e);
                    showToast("Server ulanish xatosi.", 'warning');
                }
            }
        }
    };

    // ── Event Listeners ──
    var catalogTriggerBtn = document.getElementById('catalogTriggerBtn');
    if (catalogTriggerBtn) {
        catalogTriggerBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleCatalog();
        });
    }

    var cartTriggerBtn = document.getElementById('cartTriggerBtn');
    if (cartTriggerBtn) {
        cartTriggerBtn.addEventListener('click', function() {
            openDrawer('cartDrawer');
            renderCartDrawer();
        });
    }

    var favTriggerBtn = document.getElementById('favTriggerBtn');
    if (favTriggerBtn) {
        favTriggerBtn.addEventListener('click', function() {
            openDrawer('favDrawer');
            renderFavoritesDrawer();
        });
    }

    var loginBtn = document.getElementById('loginTriggerBtn');
    if (loginBtn) loginBtn.addEventListener('click', showLogin);
    
    var adminShortcutLink = document.getElementById('adminShortcutLink');
    if (adminShortcutLink) adminShortcutLink.addEventListener('click', function(e) {
        e.preventDefault();
        showLogin();
    });

    var cartDrawerCloseBtn = document.getElementById('cartDrawerCloseBtn');
    if (cartDrawerCloseBtn) cartDrawerCloseBtn.addEventListener('click', closeAllDrawers);
    
    var favDrawerCloseBtn = document.getElementById('favDrawerCloseBtn');
    if (favDrawerCloseBtn) favDrawerCloseBtn.addEventListener('click', closeAllDrawers);
    
    var overlayBackdrop = document.getElementById('overlayBackdrop');
    if (overlayBackdrop) {
        overlayBackdrop.addEventListener('click', function() {
            closeAllDrawers();
            closeCatalog();
        });
    }

    var searchBtn = document.getElementById('searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', triggerSearch);
    
    var searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                if (e.ctrlKey && e.altKey && e.shiftKey) {
                    e.preventDefault();
                    localStorage.setItem('techAdminLoggedIn', 'true');
                    localStorage.setItem('techAdminUser', 'Admin');
                    window.location.href = 'admin.html';
                } else {
                    triggerSearch();
                }
            }
        });
    }

    // (Secret admin access is now via search bar, not keyboard shortcut)

    // Mobile Bottom Actions
    var mHome = document.getElementById('mobileHomeBtn');
    var mCat = document.getElementById('mobileCatalogBtn');
    var mCart = document.getElementById('mobileCartBtn');
    var mFav = document.getElementById('mobileFavBtn');
    var mUser = document.getElementById('mobileUserBtn');

    function setActiveMobileTab(element) {
        document.querySelectorAll('.mobile-nav-item').forEach(function(el) { el.classList.remove('active'); });
        if (element) element.classList.add('active');
    }

    if (mHome) {
        mHome.addEventListener('click', function() {
            setActiveMobileTab(mHome);
            activeCategoryFilter = "Hammasi";
            searchQuery = "";
            document.getElementById('searchInput').value = "";
            closeAllDrawers();
            closeCatalog();
            renderCategoryTabs();
            triggerSkeletonLoader();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    if (mCat) {
        mCat.addEventListener('click', function(e) {
            e.stopPropagation();
            setActiveMobileTab(mCat);
            toggleCatalog();
        });
    }

    if (mCart) {
        mCart.addEventListener('click', function() {
            setActiveMobileTab(mCart);
            openDrawer('cartDrawer');
            renderCartDrawer();
        });
    }

    if (mFav) {
        mFav.addEventListener('click', function() {
            setActiveMobileTab(mFav);
            openDrawer('favDrawer');
            renderFavoritesDrawer();
        });
    }

    if (mUser) {
        mUser.addEventListener('click', function() {
            setActiveMobileTab(mUser);
            showLogin();
        });
    }

    // Checkout
    var checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            var total = cart.reduce(function(acc, item) {
                var p = products.find(function(prod) { return prod.id === item.id; });
                return acc + (p ? p.price * item.quantity : 0);
            }, 0);
            
            showToast("Rahmat! Jami qiymati " + total.toLocaleString('uz-UZ') + " so'mlik buyurtmangiz qabul qilindi.", 'success');
            cart = [];
            saveCart();
            closeAllDrawers();
        });
    }

    var catalogMenu = document.getElementById('catalogMenu');
    if (catalogMenu) {
        catalogMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    document.addEventListener('click', function() {
        if (isCatalogOpen) closeCatalog();
    });

    // Pulse keyframes CSS injection for cart icons
    var style = document.createElement('style');
    style.innerHTML = `
        @keyframes pulseTarget {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); color: var(--primary); }
            100% { transform: scale(1); }
        }
        .pulse-animation {
            animation: pulseTarget 0.4s ease;
        }
    `;
    document.head.appendChild(style);

    // Initial Boot
    setupTheme();
    setupCatalogMenu();
    renderPopularCategories();
    renderCategoryTabs();
    setupCarousel();
    setupSuggestions();
    fetchProducts(); // Auto-detect environment & Load products

})();
