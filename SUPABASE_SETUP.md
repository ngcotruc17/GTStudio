# Hướng Dẫn Kết Nối Supabase cho GT Studio

## 1. Tạo Project Supabase

1. Truy cập [https://supabase.com](https://supabase.com) và đăng nhập (hoặc tạo tài khoản miễn phí).
2. Click **"New Project"**, đặt tên project (ví dụ: `gt-studio`).
3. Chọn region gần nhất (Singapore hoặc Tokyo).
4. Đặt database password và lưu lại.
5. Đợi project khởi tạo xong (~2 phút).

## 2. Lấy API Keys

1. Vào **Settings → API** trong dashboard Supabase.
2. Copy **Project URL** và **anon public key**.
3. Tạo file `.env.local` trong thư mục gốc dự án:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Tạo Database Schema

Vào **SQL Editor** trong Supabase Dashboard và chạy đoạn SQL sau:

```sql
-- ================================
-- GT Studio Database Schema
-- ================================

-- Bảng Sản phẩm
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('script', 'nui', 'source')),
  price INTEGER NOT NULL,
  resmon TEXT NOT NULL DEFAULT '0.00ms',
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  features TEXT[] NOT NULL DEFAULT '{}',
  native_functions TEXT[] NOT NULL DEFAULT '{}',
  video_url TEXT DEFAULT '',
  image TEXT DEFAULT '',
  badge TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bảng Đánh giá khách hàng
CREATE TABLE testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  avatar TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  content TEXT NOT NULL,
  date TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bảng FAQ
CREATE TABLE faq (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================
-- Row Level Security (RLS)
-- ================================

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faq ENABLE ROW LEVEL SECURITY;

-- Cho phép đọc công khai (anon key)
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Testimonials are viewable by everyone"
  ON testimonials FOR SELECT
  USING (true);

CREATE POLICY "FAQ is viewable by everyone"
  ON faq FOR SELECT
  USING (true);

-- ================================
-- Indexes
-- ================================

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_faq_sort_order ON faq(sort_order);
```

## 4. Import Mock Data (Tùy chọn)

Nếu muốn import dữ liệu mẫu vào Supabase, chạy SQL sau:

```sql
-- Import sản phẩm mẫu
INSERT INTO products (id, name, category, price, resmon, short_description, description, features, native_functions, video_url, image, badge) VALUES
('gt-garage', 'GT Garage System', 'script', 350000, '0.00ms',
 'Hệ thống garage đa điểm với giao diện NUI hiện đại, hỗ trợ đa framework.',
 'Hệ thống quản lý garage chuyên nghiệp với giao diện NUI React đẹp mắt.',
 ARRAY['Giao diện NUI React responsive', 'Hỗ trợ đa điểm garage', 'Phân loại xe theo class'],
 ARRAY['GetEntityCoords', 'CreateVehicle', 'SetEntityHeading'],
 'https://www.youtube.com/embed/dQw4w9WgXcQ', '/products/garage.webp', 'Bán chạy'),

('gt-hud', 'GT HUD Pro', 'nui', 500000, '0.01ms',
 'HUD hiện đại phong cách Cyberpunk với minimap tùy chỉnh.',
 'Bộ HUD toàn diện với thiết kế Cyberpunk ấn tượng.',
 ARRAY['Thiết kế Cyberpunk', 'Hiển thị real-time', 'Minimap tùy chỉnh'],
 ARRAY['GetEntityHealth', 'GetPedArmour', 'GetEntitySpeed'],
 'https://www.youtube.com/embed/dQw4w9WgXcQ', '/products/hud.webp', 'Hot');
```

## 5. Tích Hợp Vào Code

Hiện tại web đang dùng mock data từ thư mục `/data`. Để chuyển sang Supabase:

### Ví dụ: Fetch sản phẩm từ Supabase

```typescript
// lib/api.ts
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { products as mockProducts } from '@/data/products';
import type { Product } from '@/types';

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return mockProducts;
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return mockProducts; // Fallback to mock data
  }

  return data.map(item => ({
    id: item.id,
    name: item.name,
    category: item.category,
    price: item.price,
    resmon: item.resmon,
    description: item.description,
    shortDescription: item.short_description,
    features: item.features,
    nativeFunctions: item.native_functions,
    videoUrl: item.video_url,
    image: item.image,
    badge: item.badge,
  }));
}
```

## 6. Deploy lên Vercel

1. Push code lên GitHub.
2. Truy cập [https://vercel.com](https://vercel.com), import repository.
3. Thêm Environment Variables trong Vercel Dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**.

## Ghi chú

- Kế hoạch miễn phí của Supabase: 500MB database, 1GB storage, 2GB bandwidth.
- Mock data luôn là fallback nếu Supabase chưa được cấu hình.
- RLS đã được bật để bảo mật, chỉ cho phép đọc công khai.
