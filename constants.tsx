
import { Category, Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'cpu-1',
    name: 'Intel Core i9-14900K',
    category: Category.CPU,
    price: 9850000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfvGCSwA-p9zKssy-Iyu-1lmPfF8Tbnv0uBg&s',
    description: 'Prosesor gaming terbaik dengan 24 core dan 32 thread untuk performa ekstrem.',
    specs: { 'Inti': '24', 'Thread': '32', 'Kecepatan': '6.0 GHz' },
    stock: 12,
    isNew: true
  },
  {
    id: 'gpu-1',
    name: 'NVIDIA GeForce RTX 4090',
    category: Category.GPU,
    price: 34500000,
    image: 'https://oneit-solution.com/wp-content/uploads/2023/07/b26d3e58-937c-45b5-b667-9846c09d56e6.jpg',
    description: 'Kartu grafis tercepat untuk gamer dan kreator dengan memori 24GB G6X.',
    specs: { 'Memori': '24GB GDDR6X', 'TDP': '450W', 'Bus': '384-bit' },
    stock: 5,
    isNew: true
  },
  {
    id: 'mb-1',
    name: 'ASUS ROG Maximus Z790 Dark Hero',
    category: Category.MB,
    price: 11200000,
    image: 'https://dlcdnwebimgs.asus.com/files/media/6E2741FD-9665-46E9-9D2B-1DAA67590550/v1/img/spec/performance-m.jpg',
    description: 'Motherboard Z790 premium dengan dukungan PCIe 5.0 dan Wi-Fi 7.',
    specs: { 'Soket': 'LGA1700', 'Form Factor': 'ATX', 'Max RAM': '192GB' },
    stock: 8
  },
  {
    id: 'ram-1',
    name: 'G.Skill Trident Z5 RGB 64GB DDR5-6400',
    category: Category.RAM,
    price: 4150000,
    image: 'https://m.media-amazon.com/images/I/71DiVTefKBL._AC_UF894,1000_QL80_.jpg',
    description: 'Memori DDR5 performa ekstrem dengan pencahayaan RGB yang dapat dikustomisasi.',
    specs: { 'Kapasitas': '64GB (2x32)', 'Kecepatan': '6400 MT/s', 'Latensi': 'CL32' },
    stock: 25
  },
  {
    id: 'storage-1',
    name: 'Samsung 990 Pro 2TB NVMe',
    category: Category.STORAGE,
    price: 3100000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtxMI22nJA9tyyg_vHjPEI_be96yui6TdIzA&s',
    description: 'SSD terbaik dengan kecepatan baca hingga 7450 MB/s.',
    specs: { 'Antarmuka': 'PCIe 4.0 x4', 'Baca': '7450 MB/s', 'Tulis': '6900 MB/s' },
    stock: 40
  },
  {
    id: 'psu-1',
    name: 'Corsair RM1000x Shift',
    category: Category.PSU,
    price: 3450000,
    image: 'https://m.media-amazon.com/images/I/81dwGXVwpgL.jpg',
    description: 'Catu daya 80+ Gold full modular dengan konektor di sisi samping.',
    specs: { 'Daya': '1000W', 'Rating': '80+ Gold', 'Modular': 'Ya' },
    stock: 15
  },
  {
    id: 'case-1',
    name: 'Lian Li O11 Dynamic EVO XL',
    category: Category.CASE,
    price: 4200000,
    image: 'https://lian-li.com/wp-content/uploads/2023/09/O11D-EVO-XL.webp',
    description: 'Casing full-tower luas yang dioptimalkan untuk pendinginan air.',
    specs: { 'Tipe': 'Full Tower', 'Bahan': 'Aluminium/Tempered Glass', 'Radiator': 'Mendukung 420mm' },
    stock: 10
  },
  {
    id: 'gpu-2',
    name: 'AMD Radeon RX 7900 XTX',
    category: Category.GPU,
    price: 17800000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqDX-dWut0wKI7EXVGcqoH2S3hEgAYRxlyxw&s',
    description: 'GPU flagship AMD dengan arsitektur RDNA 3 dan memori 24GB.',
    specs: { 'Memori': '24GB GDDR6', 'TDP': '355W', 'Arsitektur': 'RDNA 3' },
    stock: 14
  }
];
