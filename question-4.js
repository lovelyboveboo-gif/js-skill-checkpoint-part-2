/*
- สมมุติว่ามีข้อมูลพนักงานจาก 3 บริษัทคือ alphaTech, betaSoft และ gammaDev 
  เก็บอยู่ในรูปแบบ Array ของ Object ตามตัวอย่างด้านล่าง👇
*/
  const alphaTech = [
    { name: 'Alice', age: 23, department: 'Engineering' },
    { name: 'Bob', age: 19, department: 'Design' }
  ];
  
  const betaSoft = [
    { name: 'Charlie', age: 28, department: 'Engineering' },
    { name: 'David', age: 17, department: 'Support' }
  ];
  
  const gammaDev = [
    { name: 'Eve', age: 25, department: 'Marketing' },
    { name: 'Faythe', age: 18, department: 'Engineering' },
    { name: 'Grace', age: 20, department: 'Engineering' }
  ];

/*
- สมมุติว่ามีข้อมูลพนักงานจาก 3 บริษัทคือ alphaTech, betaSoft และ gammaDev 
  เก็บอยู่ในรูปแบบ Array ของ Object ตามตัวอย่างด้านล่าง👇

  // [
  //     { name: 'Alice', company: 'alphaTech' },
  //     { name: 'Charlie', company: 'betaSoft' },
  //     { name: 'Grace', company: 'gammaDev' }
  // ]
  

- แต่ตอนนี้โค้ดยังทำงานไม่ถูกต้อง ให้ทำการ Debug เพื่อให้ได้ผลลัพธ์ตามที่กำหนด
- จะสังเกตว่าผลลัพธ์สุดท้ายต้องการชื่อบริษัทด้วย เราต้องเพิ่ม Key ที่เป็น `company` เข้าไปด้วย
*/

const alphaTechWithCompany = alphaTech.map(employee => ({
  ...employee,
  company: "alphaTech"
}));

const betaSoftWithCompany = betaSoft.map(employee => ({
  ...employee,
  company: "betaSoft"
}));

/*
1. ยังไม่ได้เพิ่ม gammaDev ในรูปแบบ array built-in ที่มี spread es6 ใน object 
จากที่โจทย์ให้มาเริ่มต้น จะมีแค่ alphaTech & betaSoft   
*/
const gammaDevWithCompany = gammaDev.map(employee => ({
  ...employee,
  company: "gammaDev"
}));

const allEmployees = [...alphaTechWithCompany, ...betaSoftWithCompany, ...gammaDevWithCompany];    
// 2. เพิ่ม gammaDevWithCompany ให้อยู่ในรูปแบบ spread es6 ก่อนหน้านี้มีแค่ alphaTech & betaSoft ที่โจทย์ให้มา

const result = allEmployees.filter((employee) => {
  return employee.department === 'Engineering' && employee.age >= 20; // 3. Engineering สะกดผิดเป็น Enginring 
}).map((employee) => {
  return {
    name: employee.name,
    company: employee.company // 4. value ของ company อยู่ในรูปแบบ str ที่ว่าง เลยเปลี่ยนเป็น employee.company เพื่อดึงค่าจาก map
  };
});

console.log(result);

