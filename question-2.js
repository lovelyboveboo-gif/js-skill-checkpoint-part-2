/*
สมมุติว่ามี Variable students ที่บรรจุ Array ของ Object ที่เก็บข้อมูลนักเรียนที่มีชื่อและคะแนน ตามตัวอย่างด้านล่าง
*/

const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

/*
- ให้เขียนโปรแกรมโดยใช้ Built-in Array Function ทำกระบวนการต่อไปนี้
    1. ให้กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50 
    2. ให้เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10% 
    3. ให้หาผลรวมของคะแนนทั้งหมดจากข้อ 2 
    4. ให้นำคะแนนที่รวมแล้ว มาแสดงบนหน้าจอ Console ในรูปแบบ
    `"Total score is <ค่าของคะแนนที่รวมแล้ว>"` (ห้าม Hard-Code ค่าเข้าไปใน String โดยตรง) 
        
        ยกตัวอย่างเช่น
        // ถ้า students มีค่าตามนี้
        const students = [
          { name: 'Alice', score: 42 },
          { name: 'Bob', score: 55 },
          { name: 'Charlie', score: 68 },
          { name: 'David', score: 48 },
          { name: 'Eve', score: 91 }
        ];

        // โปรแกรมของเราต้องแสดงผลออกมาว่า
            "Total score is 235.4"

        // ถ้าใครได้ "Total score is 235.40000000000003" ถือว่าโอเค
*/

// เริ่มเขียนโค้ดตรงนี้

// 1. กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50 ✅ 
const totalScore = students
  .filter((student) => student.score > 50)  //ใช้ filter เพราะต้องการคัดคะแนนที่น้อยกว่า 50

// 2. เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10% ✅ 
  .map((student) => student.score * 1.1)  // ใช้ map เพราะต้องการที่จะเพิ่มของคะแนนของนักเรียนขึ้น10% 

// 3. หาผลรวมของคะแนนทั้งหมดจากข้อ 2 ✅
  .reduce((sum, score) => sum + score, 0); // ใช้ reduce เพราะต้องการรวมคะแนน

// 4. นำคะแนนที่รวมแล้ว มาแสดงบนหน้าจอ Console ในรูปแบบ
// `"Total score is <ค่าของคะแนนที่รวมแล้ว>"` (ห้าม Hard-Code ค่าเข้าไปใน String โดยตรง) ✅
console.log(`Total score is ${totalScore}`);