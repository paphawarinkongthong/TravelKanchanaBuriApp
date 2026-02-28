📱 แอปพลิเคชันท่องเที่ยวจังหวัดกาญจนบุรี (React Native) : rn-6652410003-thai-kanchanaburi-app
Screen Shot : folder Screen shot
Database : folder Supabase schemas


แอปพลิเคชันมือถือ (Mobile Application) สำหรับแนะนำสถานที่ท่องเที่ยว ร้านอาหาร ร้านกาแฟ วัด และงานประเพณีในจังหวัดกาญจนบุรี
พัฒนาด้วย React Native (TypeScript) รองรับ Android และ iOS

✨ ฟีเจอร์

🏔️ หน้าหลัก (Home)

🗺️ สถานที่ท่องเที่ยว (Attractions)

🍜 ร้านอาหาร (Restaurants)

☕ ร้านกาแฟ/ของหวาน (Cafes)

🛕 วัด/ศาสนสถาน (Temples)

🎉 งานประเพณี (Festivals)

➕ หน้าจัดการข้อมูล (Admin)

🎨 ธีมสีของแอป

สีฟ้า (Sky Blue) - Primary

สีขาว - Background

สีดำ - Text

รองรับการปรับแต่ง StyleSheet ภายในแต่ละหน้า

🛠️ เทคโนโลยีที่ใช้

React Native 0.73

TypeScript

React Navigation (Native Stack)

Supabase (Database + Storage)

TravelAppRN
│
├── index.tsx
├── app.json
├── package.json
│
└── src
    ├── App.tsx
    │
    ├── pages
    │   ├── Home.tsx
    │   ├── Attractions.tsx
    │   ├── Restaurants.tsx
    │   ├── Cafes.tsx
    │   ├── Temples.tsx
    │   ├── Festivals.tsx
    │   ├── Admin.tsx
    │   └── NotFound.tsx
    │
    ├── components
    │   ├── PlaceCard.tsx
    │   └── designAssets
    │       └── ImageWithFallback.tsx
    │
    └── lib
        └── supabase.ts