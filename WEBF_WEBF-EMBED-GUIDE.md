## Tích hợp Vite React vào Flutter qua WebF (Android Emulator)

### 1. Cấu hình Vite cho thiết bị/emulator

- **vite.config.ts**:

```ts
import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // Alias ví dụ: stub cho thư viện không tương thích (xem mục 4)
      sonner: path.resolve(__dirname, './src/app/compat/sonner-webf.ts'),
    },
  },
  server: {
    host: '0.0.0.0', // cho phép emulator / thiết bị khác truy cập
    port: 5173,
  },
});
```

**Lưu ý**  
- `host: '0.0.0.0'` giúp Android emulator truy cập được.  
- `port` nên cố định (vd: `5173`) để Flutter/WebF dùng URL ổn định.

---

### 2. Đảm bảo layout web full height

- **src/styles/index.css**:

```css
@import './fonts.css';
@import './tailwind.css';
@import './theme.css';

/* Rất quan trọng khi nhúng trong WebF */
html,
body,
#root {
  height: 100%;
}
```

Điều này giúp các container dùng `h-full` (như `Layout`) thực sự chiếm đủ chiều cao, tránh trường hợp WebF chỉ hiển thị nền trắng.

---

### 3. URL đúng khi gọi từ Android Emulator

Trong Flutter, **không dùng `localhost`**.  
Dùng `10.0.2.2` để trỏ về máy host:

```dart
const int webPort = 5173;

String get webBaseUrl {
  // Android emulator
  return 'http://10.0.2.2:$webPort/';
}
```

Ví dụ dùng với WebF:

```dart
bundle: WebFBundle.fromUrl(webBaseUrl),
```

---

### 4. Thay thế thư viện web không tương thích bằng stub

Một số thư viện UI (vd: `sonner`) có thể lỗi trong WebF vì thao tác trực tiếp DOM/CSS.  
Giải pháp: alias sang stub nhẹ.

1. **Alias trong `vite.config.ts`** (xem lại mục 1):

```ts
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
    sonner: path.resolve(__dirname, './src/app/compat/sonner-webf.ts'),
  },
},
```

2. **Stub file** – `src/app/compat/sonner-webf.ts`:

```ts
// Lightweight toast stub for WebF / embedded environments.
type ToastOptions = {
  description?: string;
  duration?: number;
  icon?: string;
};

type ToastFn = (message: string, options?: ToastOptions) => void;

const logToast: ToastFn = (message, options) => {
  if (typeof window !== 'undefined' && (window as any).console) {
    console.log('[toast]', message, options || {});
  }
};

export const toast: ToastFn & {
  success: ToastFn;
  error: ToastFn;
  info: ToastFn;
} = Object.assign(logToast, {
  success: logToast,
  error: logToast,
  info: logToast,
});
```

3. **Code web giữ nguyên import**:

```ts
import { toast } from 'sonner';
```

Khi chạy bằng Vite, module `sonner` sẽ được thay bằng stub và không còn gây lỗi trong WebF.

---

### 5. Cấu hình Flutter + WebF mẫu

**lib/main.dart**:

```dart
import 'package:flutter/material.dart';
import 'package:webf/webf.dart';

void main() {
  WebFControllerManager.instance.initialize(
    WebFControllerManagerConfig(
      maxAliveInstances: 5,
      maxAttachedInstances: 3,
    ),
  );

  WebFControllerManager.instance.addWithPrerendering(
    name: 'home',
    createController: () => WebFController(),
    bundle: WebFBundle.fromUrl('http://10.0.2.2:5173'),
  );

  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        body: WebF.fromControllerName(
          controllerName: 'home',
          loadingWidget: CircularProgressIndicator(),
        ),
      ),
    );
  }
}
```

**Nguyên tắc**  
- WebF widget phải có kích thước rõ ràng (ở đây đặt trực tiếp làm `body` của `Scaffold` → full screen).  
- URL bundle dùng `http://10.0.2.2:<port>/` khi chạy trên Android emulator.  
- `addWithPrerendering` giúp preload bundle trước khi hiển thị widget.

---

### 6. Checklist nhanh cho dự án mới

1. **Web (Vite/React)**  
   - [ ] `server.host = '0.0.0.0'`, `server.port` cố định.  
   - [ ] `html, body, #root { height: 100%; }`.  
   - [ ] Với thư viện UI phức tạp bị lỗi trong WebF:
     - [ ] Tạo stub tương thích.  
     - [ ] Thêm `resolve.alias` để map module gốc sang stub.

2. **Flutter/WebF**  
   - [ ] Dùng `http://10.0.2.2:<port>/` cho Android emulator.  
   - [ ] Đảm bảo WebF widget chiếm full màn hình (hoặc bọc bằng `Expanded` / `SizedBox.expand`).  
   - [ ] Khởi tạo `WebFControllerManager` và `addWithPrerendering` trong `main()` trước `runApp`.

3. **Khi chạy thực tế**  
   - [ ] Chạy `npm run dev`, kiểm tra `http://localhost:<port>` hoạt động.  
   - [ ] Chạy Flutter app, xem log WebF:
     - Nếu có lỗi JS liên quan thư viện nào → cân nhắc dùng pattern alias + stub như với `sonner`.

