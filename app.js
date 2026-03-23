// 1. Foydalanuvchi ma'lumotlarini o'z ichiga olgan massiv
const users = [
  { id: 1, name: "Ali", age: 25, active: true },
  { id: 2, name: "Vali", age: 30, active: false },
  { id: 3, name: "Sami", age: 22, active: true },
];

// 2. Faqat aktiv foydalanuvchilarni filtrlash
const activeUsers = users.filter(user => user.active);

// 3. Faol foydalanuvchilar ismlarini olish
const names = activeUsers.map(user => user.name);

// 4. Natijani konsolga chiqarish
console.log("Aktiv foydalanuvchilar:", names);

// 5. Yosh o'rtachasini hisoblash
const totalAge = users.reduce((sum, user) => sum + user.age, 0);
const averageAge = totalAge / users.length;

// 6. Natijalarni ko'rsatish
console.log(`Jami foydalanuvchilar: ${users.length}`);
console.log(`O'rtacha yosh: ${averageAge.toFixed(1)}`);
