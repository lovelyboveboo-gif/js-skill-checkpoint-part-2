/*
- สมมุติว่ามี Variable 2 อันคือ
    - `techupPeople` ที่บรรจุ Array ของ Object ที่เก็บข้อมูลพนักงานในบริษัทเทคอัพที่มีชื่อ และอายุ
    - และ `techcoolPeople` ที่บรรจุ Array ของ Object ที่เก็บข้อมูลพนักงานในบริษัทเทคคูลที่มีชื่อ 
    และอายุ ตามตัวอย่างด้านล่าง
*/
const techupPeople = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 16 },
];

const techcoolPeople = [
  { name: "David", age: 25 },
  { name: "Eve", age: 19 },
];

/*
- ให้เขียนโปรแกรมดังนี้
    1) ให้รวม Object ใน Array ของ Variable `techupPeople` และ `techcoolPeople` 
    เข้าไปใน Array `allPeople` โดยใช้ใช้เทคนิคของ ES6 
    2) จากนั้น ให้กรองพนักงานที่มีอายุน้อยกว่า 20 โดยใช้ Built-in Array Function 
    
- ผลลัพธ์ของโปรแกรมควรจะแสดงแบบนี้
[
  { name: 'Alice', age: 17 },
  { name: 'Charlie', age: 16 },
  { name: 'Eve', age: 19 }
]
*/

// เริ่มเขียนโค้ดตรงนี้

// 1. รวม Object ใน Array ของ Variable `techupPeople` และ `techcoolPeople` 
// เข้าไปใน Array `allPeople` โดยใช้ใช้เทคนิคของ ES6 ✅
const allPeople = [...techupPeople, ...techcoolPeople];

// 2. กรองพนักงานที่มีอายุน้อยกว่า 20 โดยใช้ Built-in Array Function ✅
const filteredPeople = allPeople.filter(person => person.age < 20);

// 3. Console ✅
console.log(filteredPeople);
