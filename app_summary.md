Analisa secara mendalam projek baru ini dan sesuaikan untuk membuat sebuah landing page yang diperuntukkan untuk usaha Pizza "Street Food". Design dasarnya adalah sebagai berikut. Pastikan terdapat listing menu makanannya dalam bentuk halaman tersendiri dan data json produk harus dibuat terpisah.
Aku ingin di projek React ini memakai styling dengan menggunakan Tailwind CSS.


<!DOCTYPE html>
<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Emperano Pizza | Pizzanya Rakyat Indonesia</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&amp;family=Montserrat:wght@400;600;800&amp;family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet"/>
<script>
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        primary: "#1a4d2e", // Deep Green from menu
                        accent: "#e63946",  // Vibrant Red/Orange from menu
                        "background-light": "#fdfaf1", // Paper-like light color
                        "background-dark": "#0f1712", // Darker version of primary
                    },
                    fontFamily: {
                        display: ["Bebas Neue", "sans-serif"],
                        body: ["Montserrat", "sans-serif"],
                    },
                    borderRadius: {
                        DEFAULT: "0.5rem",
                    },
                },
            },
        };
    </script>
<style>
        .ripped-bottom {
            mask-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg"><path d="M0,20 L30,10 L60,30 L90,15 L120,25 L150,5 L180,20 L210,10 L240,30 L270,15 L300,25 L330,5 L360,20 L390,10 L420,30 L450,15 L480,25 L510,5 L540,20 L570,10 L600,30 L630,15 L660,25 L690,5 L720,20 L750,10 L780,30 L810,15 L840,25 L870,5 L900,20 L930,10 L960,30 L990,15 L1020,25 L1050,5 L1080,20 L1110,10 L1140,30 L1170,15 L1200,25 L1230,5 L1260,20 L1290,10 L1320,30 L1350,15 L1380,25 L1410,5 L1440,20 L1440,40 L0,40 Z" fill="black"/></svg>');
            mask-repeat: no-repeat;
            mask-position: bottom;
            mask-size: 100% 40px;
        }
        .ripped-top {
            mask-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg"><path d="M0,20 L30,30 L60,10 L90,25 L120,15 L150,35 L180,20 L210,30 L240,10 L270,25 L300,15 L330,35 L360,20 L390,30 L420,10 L450,25 L480,15 L510,35 L540,20 L570,30 L600,10 L630,25 L660,15 L690,35 L720,20 L750,30 L780,10 L810,25 L840,15 L870,35 L900,20 L930,30 L960,10 L990,25 L1020,15 L1050,35 L1080,20 L1110,30 L1140,10 L1170,25 L1200,15 L1230,35 L1260,20 L1290,30 L1320,10 L1350,25 L1380,15 L1410,35 L1440,20 L1440,0 L0,0 Z" fill="black"/></svg>');
            mask-repeat: no-repeat;
            mask-position: top;
            mask-size: 100% 40px;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-body transition-colors duration-300">
<nav class="sticky top-0 z-50 bg-primary/95 backdrop-blur-sm text-white py-4 shadow-lg border-b border-white/10">
<div class="container mx-auto px-6 flex justify-between items-center">
<div class="flex items-center space-x-2">
<h1 class="font-display text-4xl tracking-widest">EMPERANO</h1>
</div>
<div class="hidden md:flex space-x-8 font-semibold text-sm uppercase tracking-wider">
<a class="hover:text-accent transition" href="#">Home</a>
<a class="hover:text-accent transition" href="#menu">Menu</a>
<a class="hover:text-accent transition" href="#locations">Locations</a>
<a class="hover:text-accent transition" href="#about">Story</a>
</div>
<div class="flex items-center space-x-4">
<button class="p-2 hover:bg-white/10 rounded-full" onclick="document.documentElement.classList.toggle('dark')">
<span class="material-symbols-outlined">contrast</span>
</button>
<a class="bg-accent hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold transition transform hover:scale-105" href="#menu">ORDER NOW</a>
</div>
</div>
</nav>
<header class="relative bg-primary text-white overflow-hidden pb-20">
<div class="absolute inset-0 opacity-10 pointer-events-none">
<img alt="Pizza texture" class="w-full h-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACpgtHoCcEsdG5v8XwOb9hGTGz9yTrDYRzDQo-MHebF-OeazYyq0qNYNVxhQMNpt_EIxcsWju1Zp3wHLNr3NyDG9o-HE0neZGLibubbujodzoYFJ23IGMNEYVgWnyw47GxgrJyPZpitJwG0-xW6uBvzfPnigmrYP2tdgKKRKzUnHCVPiT441yYswQIxpayV8ljWtqywLUyJs8hCc-d0Qkv01hJZB2O8-RGKDDBQTh8mda9jNALnQepN5H6sOEteGZaspj1u8Ad8Vg"/>
</div>
<div class="container mx-auto px-6 pt-20 pb-16 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
<div class="text-center lg:text-left">
<h2 class="font-display text-7xl md:text-9xl leading-tight mb-4 animate-fade-in">PIZZANYA<br/><span class="text-accent">RAKYAT</span><br/>INDONESIA!</h2>
<p class="text-xl mb-8 opacity-90 max-w-lg mx-auto lg:mx-0">Nikmati sensasi pizza kualitas premium dengan harga kaki lima. Panggang &amp; pilih topping sendiri!</p>
<div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
<a class="bg-accent text-white px-10 py-4 rounded-lg font-bold text-xl hover:bg-red-700 transition shadow-xl inline-flex items-center justify-center" href="#menu">
<span class="material-symbols-outlined mr-2">shopping_bag</span> LIHAT MENU
                    </a>
<a class="border-2 border-white/50 text-white px-10 py-4 rounded-lg font-bold text-xl hover:bg-white hover:text-primary transition inline-flex items-center justify-center" href="#locations">
<span class="material-symbols-outlined mr-2">near_me</span> CARI CABANG
                    </a>
</div>
</div>
<div class="relative group">
<div class="absolute -inset-4 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/30 transition duration-500"></div>
<img alt="Steaming Hot Pepperoni Pizza" class="relative z-10 w-full h-auto drop-shadow-2xl rounded-2xl transition duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY9sDfXk7mpd3l02RuLIIBQwX7uryJu3zD0awdNcmGTRWG05WDcdTH9cW-VMhA5FW3xcxVr6eppWgZj4vZengX1Ygr7TeVI-NZI28TI1t9nhhpIBxLEeShRdW9cRipG8segGoMfP6q90rfn5PLb1RR4OepXIXgKVjgozXdtZpHkAkjtKgRqWk6vXFyoXM6Fj92ubnHiB0vVVzIfWFiwBpoE6N07IsWwwnLCWsZdHVsTuQH3wDzwu7ZC8CEcph2plI8RW1Nxx_-UJA"/>
<div class="absolute -bottom-6 -right-6 bg-accent p-6 rounded-full text-white font-display text-4xl shadow-2xl rotate-12 group-hover:rotate-0 transition duration-500">
                    START 35K!
                </div>
</div>
</div>
<div class="absolute bottom-0 left-0 w-full h-10 bg-background-light dark:bg-background-dark ripped-top"></div>
</header>
<section class="py-20 px-6" id="menu">
<div class="container mx-auto">
<div class="flex items-center justify-between mb-12">
<div>
<span class="bg-accent text-white px-4 py-1 rounded font-bold text-sm">FAVORIT</span>
<h2 class="text-4xl md:text-5xl font-display mt-2 text-primary dark:text-white">BEST SELLERS</h2>
</div>
<a class="text-primary dark:text-white font-bold hover:text-accent underline transition" href="#">Lihat Semua Menu</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
<div class="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 group">
<div class="relative overflow-hidden h-48">
<img alt="Margherita" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWjYAwnxO2qSDVlq2bxCXd9-srCyD7niGVjuGL4wktLwG_vhKEYzjUyd2loiXCJeMkbunxPphe3FCJbeglTx6hN-N_ufettVDL_FkkMhzu4Bswjetzgk930bc3vh2UtL4oC41Ql88W_ndTQOdzEWn4X7QbqyYgm0momaImXDij8VVlutEaMKEx8V88uU60H0lzbPuuBsBfSnM4OluGwcB_RccBmYG7g3MlVfFgL6mxdwmV6Z7lqimC704-WMbnIaGU6yNw0L6U-zg"/>
<div class="absolute top-4 right-4 bg-primary text-white font-bold px-3 py-1 rounded-full text-sm">35K</div>
</div>
<div class="p-6">
<h3 class="font-display text-2xl mb-2 text-zinc-900 dark:text-white uppercase">MARGHERITA 🇮🇹</h3>
<p class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">Homemade Tomato Sauce, Mozzarella, Fresh Basil, Parmesan, Olive Oil.</p>
<button class="w-full bg-zinc-100 dark:bg-zinc-800 text-primary dark:text-white py-3 rounded-lg font-bold hover:bg-accent hover:text-white dark:hover:bg-accent transition flex items-center justify-center">
<span class="material-symbols-outlined mr-2">add_shopping_cart</span> TAMBAH
                        </button>
</div>
</div>
<div class="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 group">
<div class="relative overflow-hidden h-48">
<img alt="Beef Pepperoni" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQV2H23DWpS9bitYeMFrhK4RytdUOMS1rONKQq2UCYJzQC2gFDb0071mkWeKie7S76qDbFHVyLVSQdvQw0j1vOP8KU-hGW-dmL7PUs-0qQHparTeQrjDlDHQqKl1n0Mvi2l9afhHg4GszSHF_wcAqAGXgGvj_YAVjuhitN7WkSAlnLtrGaEsR6Y2NXX9dY9rYdczpWHus9STKqAF84y53MsabQdxTpilDU-gQ7p21VmiHGTXSavtCcrzTiObC9edqcb2mvlALar_4"/>
<div class="absolute top-4 right-4 bg-primary text-white font-bold px-3 py-1 rounded-full text-sm">48K</div>
</div>
<div class="p-6">
<h3 class="font-display text-2xl mb-2 text-zinc-900 dark:text-white uppercase">BEEF PEPPERONI</h3>
<p class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">Beef Pepperoni, Corn, Parmesan, Black Pepper, Oregano, Olive Oil.</p>
<button class="w-full bg-zinc-100 dark:bg-zinc-800 text-primary dark:text-white py-3 rounded-lg font-bold hover:bg-accent hover:text-white dark:hover:bg-accent transition flex items-center justify-center">
<span class="material-symbols-outlined mr-2">add_shopping_cart</span> TAMBAH
                        </button>
</div>
</div>
<div class="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 group">
<div class="relative overflow-hidden h-48">
<img alt="Meat Mania" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTGbBns3GYzYLuruUdPUPgwfYmKuoBZwvNdTqSstPIBG3RTHHV2sy2FfzCW0Y1Vf4MtltCjUuNPHQlsJBLLAYCiXxNhAYEIq-pwG28DSD5GClCc-WbIWb0Zgh1g0Yx_jODDyXbrP9bDWywgKC_8Xy_rmM1PaDXBIKSHI6k--1zh1JEW278cZ8nbstilDbZWn-kOIGLkmj2ryLhNieb2kWdMWwQSwx_i3nVH1GsbQCg3A76LNbPDQihhjlFWcYC9O_fmnCWVB8x8Yg"/>
<div class="absolute top-4 right-4 bg-primary text-white font-bold px-3 py-1 rounded-full text-sm">49K</div>
</div>
<div class="p-6">
<h3 class="font-display text-2xl mb-2 text-zinc-900 dark:text-white uppercase flex items-center">MEAT MANIA <span class="ml-2">💋</span></h3>
<p class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">Smoked Beef, Sausage, Pineapple, Paprika, Parmesan, Fresh Onion.</p>
<button class="w-full bg-zinc-100 dark:bg-zinc-800 text-primary dark:text-white py-3 rounded-lg font-bold hover:bg-accent hover:text-white dark:hover:bg-accent transition flex items-center justify-center">
<span class="material-symbols-outlined mr-2">add_shopping_cart</span> TAMBAH
                        </button>
</div>
</div>
<div class="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 group">
<div class="relative overflow-hidden h-48">
<img alt="Four Cheese" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjHVhKgVWnNtmmK_5SlMfJQw1btcdVmQ0Xxct3R8w96gColxgTvRbSAECe3Gus8SrZvYm7jK1GnWoP6d00Pwa60gj6o-FJB_HQPMAPrqhCWKxe7Pw1UosHv9mpN46VC4NWZQB0vpQ6qJPYF4LQtYE_HHUFPkaT7E3W53jxyBm0OwN_eAH2ruCmjU6giM_mvpbAxLRmYqxm2HHoESMIiEjyuD5QOafYFkg6n9Fp1Q4ihiNf1LLFzuYq5vq4kRRxWDC3zcmXDQaEPSE"/>
<div class="absolute top-4 right-4 bg-primary text-white font-bold px-3 py-1 rounded-full text-sm">47K</div>
</div>
<div class="p-6">
<h3 class="font-display text-2xl mb-2 text-zinc-900 dark:text-white uppercase">FOUR CHEESE</h3>
<p class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">Mozzarella, Cheese Sliced, Cheddar, Parmesan, Black Olives.</p>
<button class="w-full bg-zinc-100 dark:bg-zinc-800 text-primary dark:text-white py-3 rounded-lg font-bold hover:bg-accent hover:text-white dark:hover:bg-accent transition flex items-center justify-center">
<span class="material-symbols-outlined mr-2">add_shopping_cart</span> TAMBAH
                        </button>
</div>
</div>
</div>
</div>
</section>
<section class="relative bg-primary py-20 overflow-hidden" id="locations">
<div class="absolute top-0 left-0 w-full h-10 bg-background-light dark:bg-background-dark ripped-bottom"></div>
<div class="container mx-auto px-6 pt-10">
<div class="text-center mb-16">
<h2 class="font-display text-5xl md:text-6xl text-white mb-4">OUR LOCATIONS</h2>
<p class="text-white/80 max-w-2xl mx-auto">Kami hadir lebih dekat dengan kamu! Temukan stall Emperano di pinggir jalan favoritmu di seluruh Bandung &amp; Jakarta.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<div class="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-white hover:bg-white/20 transition">
<span class="material-symbols-outlined text-4xl text-accent mb-4">storefront</span>
<h3 class="text-2xl font-display mb-2">DAGO - BANDUNG</h3>
<p class="text-sm opacity-80 mb-4">Jl. Ir. H. Juanda No. 123, Bandung, Jawa Barat</p>
<span class="inline-flex items-center text-accent font-bold">BUKA 16:00 - 23:00 <span class="material-symbols-outlined ml-1 text-sm">schedule</span></span>
</div>
<div class="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-white hover:bg-white/20 transition">
<span class="material-symbols-outlined text-4xl text-accent mb-4">storefront</span>
<h3 class="text-2xl font-display mb-2">KEMANG - JAKARTA</h3>
<p class="text-sm opacity-80 mb-4">Jl. Kemang Raya No. 45, Jakarta Selatan</p>
<span class="inline-flex items-center text-accent font-bold">BUKA 17:00 - 00:00 <span class="material-symbols-outlined ml-1 text-sm">schedule</span></span>
</div>
<div class="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-white hover:bg-white/20 transition">
<span class="material-symbols-outlined text-4xl text-accent mb-4">storefront</span>
<h3 class="text-2xl font-display mb-2">ANTAPANI - BANDUNG</h3>
<p class="text-sm opacity-80 mb-4">Jl. Terusan Jakarta No. 88, Bandung</p>
<span class="inline-flex items-center text-accent font-bold">BUKA 16:00 - 23:00 <span class="material-symbols-outlined ml-1 text-sm">schedule</span></span>
</div>
</div>
<div class="mt-16 text-center">
<button class="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-accent hover:text-white transition shadow-xl">
                    LIHAT SEMUA 25+ CABANG
                </button>
</div>
</div>
<div class="absolute bottom-0 left-0 w-full h-10 bg-background-light dark:bg-background-dark ripped-top"></div>
</section>
<section class="py-24 px-6">
<div class="container mx-auto max-w-5xl bg-accent rounded-3xl p-12 relative overflow-hidden shadow-2xl">
<div class="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
<div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
<div class="text-center md:text-left text-white">
<h2 class="font-display text-5xl md:text-6xl mb-4 leading-tight">MAU JADI BAGIAN<br/>DARI KELUARGA KAMI?</h2>
<p class="text-lg opacity-90 max-w-md">Buka peluang usahamu sendiri dengan kemitraan Emperano Pizza. Murah, Mudah, Menguntungkan!</p>
</div>
<button class="bg-white text-accent px-10 py-5 rounded-2xl font-display text-3xl shadow-xl hover:scale-105 transition transform">
                    GABUNG KEMITRAAN
                </button>
</div>
</div>
</section>
<footer class="bg-zinc-900 text-white py-12 px-6">
<div class="container mx-auto grid md:grid-cols-4 gap-12">
<div class="col-span-1 md:col-span-2">
<h2 class="font-display text-4xl mb-6 tracking-widest">EMPERANO</h2>
<p class="text-zinc-400 max-w-md mb-8">Pelopor street-food pizza di Indonesia. Menghadirkan rasa autentik Italia dengan kearifan lokal yang ramah di kantong rakyat.</p>
<div class="flex space-x-4">
<a class="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-accent transition" href="#"><img alt="Instagram" class="w-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeGlX4aEWsxuPnaQdRHkGLJIGCVRIsJnT23X8p_ESBg9L2Y4tHA9FtxdVmlDEHOn-jrjRkt4k4IX4P-AQ-x8SC70K_J2uy2XMiNIiEMYj3x3pD9o2IKMouappNKdNgeSec4wGqLYqsLORpwJsvtm0jAjIRwsrlf2dLgEVxIIlrPtYCpY6FqzexUXl4KQhXUFPqnjDFB3qVGentvpnLiePX_q6SnXzH5cUEKkYzXtxM_4FCQegQ4zLzoCkIkgJRc73FxMJiwURpnNo"/></a>
<a class="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-accent transition" href="#"><img alt="Facebook" class="w-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIqXVZeBVvg9GOUiufuVYOe_5xWALoiSXtTVpm5AmvZHfZE_YsFhf3BM54el3TiRN2c5ZuGz7rF2J8nl-mSiGlsLjIt83Vy89uOu9zklRx2ld03pOCb6_zD7YV1_mlgDgw8yrNOT04IXqbWrAvarTjBFeKHG3Z1sN1DqjrwSlFnxPzAbv7eWkTyKr1VLQ06nFkPmE4R-ldAGVHT2W5ulvfQOJzKpdxCS3SeoZ4owV1VJuxy-7DVW0r1-2WELiLQYI1wBXUOO-I6Ak"/></a>
<a class="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-accent transition" href="#"><img alt="Twitter" class="w-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDniNx8f-U49RzmcUYuUDtNnzyf7futVgToSw5QQFt9AgQVL_1oYkMysT2_EhthxbIX6aRHPntovRVnzC1ePbeFUK0XFP3pRnRctL_FzP2RCigsyGCrRwGwvCsna1AhMRtCtQ8RP0tML0qgQnIE9owWKlSBXma8_gPCeDtgjAX17pR-GM49uo4geoNjOoUUwyWrBiPjuX4CVqMjqFRgF_kSiIhva3ULmQWpFuHk5EyYG73T91Vp0ghsdwL3LuzSnjQs1U-zdIThyks"/></a>
</div>
</div>
<div>
<h4 class="font-bold mb-6 text-accent uppercase tracking-widest">Quick Links</h4>
<ul class="space-y-4 text-zinc-400">
<li><a class="hover:text-white transition" href="#">Menu Lengkap</a></li>
<li><a class="hover:text-white transition" href="#">Lokasi Stall</a></li>
<li><a class="hover:text-white transition" href="#">Tentang Kami</a></li>
<li><a class="hover:text-white transition" href="#">Hubungi Kami</a></li>
</ul>
</div>
<div>
<h4 class="font-bold mb-6 text-accent uppercase tracking-widest">Contact</h4>
<ul class="space-y-4 text-zinc-400">
<li class="flex items-start">
<span class="material-symbols-outlined text-sm mr-2 mt-1">mail</span>
                        hello@emperano.com
                    </li>
<li class="flex items-start">
<span class="material-symbols-outlined text-sm mr-2 mt-1">phone</span>
                        +62 812 3456 7890
                    </li>
<li class="flex items-start">
<span class="material-symbols-outlined text-sm mr-2 mt-1">location_on</span>
                        Bandung, Indonesia
                    </li>
</ul>
</div>
</div>
<div class="container mx-auto mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
            © 2024 EMPERANO PIZZA. All rights reserved.
        </div>
</footer>

</body></html>

