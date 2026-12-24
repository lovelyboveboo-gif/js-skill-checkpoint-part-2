/*
- สมมุติว่ามี Function `getUsers` ที่ทำหน้าที่ ดึงข้อมูล User (ผู้ใช้งานในระบบ) จาก Server 
ชื่อ `Jsonplaceholder`
    - Endpoint ที่ใช้ดึงข้อมูล User คือ `https://jsonplaceholder.typicode.com/users`
- ให้เขียนโปรแกรมดังนี้
    - ดึงข้อมูล User จาก Server ชื่อ `Jsonplaceholder` ด้วย Built-in `fetch` Function
    - สมมุติว่าข้อมูลที่ได้จาก Server เป็นแบบนี้
*/
    [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: { lat: '-37.3159', lng: '81.1496' }
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets'
    }
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    address: {
      street: 'Victor Plains',
      suite: 'Suite 879',
      city: 'Wisokyburgh',
      zipcode: '90566-7771',
      geo: { lat: '-43.9509', lng: '-34.4618' }
    },
    phone: '010-692-6593 x09125',
    website: 'anastasia.net',
    company: {
      name: 'Deckow-Crist',
      catchPhrase: 'Proactive didactic contingency',
      bs: 'synergize scalable supply-chains'
    }
  },
  {
    id: 3,
    name: 'Clementine Bauch',
    username: 'Samantha',
    email: 'Nathan@yesenia.net',
    address: {
      street: 'Douglas Extension',
      suite: 'Suite 847',
      city: 'McKenziehaven',
      zipcode: '59590-4157',
      geo: { lat: '-68.6102', lng: '-47.0653' }
    },
    phone: '1-463-123-4447',
    website: 'ramiro.info',
    company: {
      name: 'Romaguera-Jacobson',
      catchPhrase: 'Face to face bifurcated interface',
      bs: 'e-enable strategic applications'
    }
  }
 ]
 
/*
- ให้แปลงข้อมูลที่ได้จาก Server ให้อยู่ในรูปแบบ Array ของชื่อที่มีความยาวตัวอักษรมากกว่า 17 ตัวอักษร 
ใช้ Built-in Array Function (Map, Filter หรือ Reduce) เช่น
- หลังจากการแปลงข้อมูล ผลลัพธ์ควรจะแสดงบนหน้าจอแบบนี้

[ 'Mrs. Dennis Schulist', 'Nicholas Runolfsdottir V', 'Clementina DuBuque' ]


- เวลาเราใช้ Built-in `fetch` Function จะได้ Response อยู่ในรูปแบบของ JSON
- ในโจทย์ข้อนี้เราอยากให้ข้อมูลในรูปแบบ JavaScript Object ซึ่งสามารถทำได้โดยการใช้ `.json()` ช่วยแปลงข้อมูล
- ตัวอย่างการใช้ `.json()` ใน Asynchronous Function
        
    async function getProducts() {
        try {
            const response = await fetch(
            'https://dummyjson.com/products'
            );

            const data = await response.json(); 
            // แปลงข้อมูล JSON ที่ได้รับจาก API ให้เป็น JavaScript Object เพื่อให้สามารถนำไปใช้งานต่อได้

            console.log(data);
        } catch (error) {
            console.log('Something went wrong:', error.message);
        }
        }

    getProducts();

*/


// เริ่มเขียนโค้ดตรงนี้

//1. สมมุติว่ามี Function `getUsers` ที่ทำหน้าที่ ดึงข้อมูล User (ผู้ใช้งานในระบบ) จาก Server 
// ชื่อ `Jsonplaceholder` ✅
async function getUsers() {
    try {
        const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'); // 2. Endpoint ที่ใช้ดึงข้อมูล User ✅
        const users = await response.json(); // 3. แปลง JSON ให้เป็น Object ก่อน จะได้เอาไปใช้ต่อได้ ✅

        // 4. เอาแค่ชื่อที่ยาวมากกว่า 17 ตัวอักษร ✅
        const longNames = users
          .map((user) => user.name)  // ใช้ map เพราะต้องการแค่ชื่อ อย่างอื่นไม่เอา
          .filter((name) => name.length > 17);  // ใช้ filter เพราะต้องการคัดชื่อที่ยาวเกิน 17 ตัว (เว้นวรรคก็นับ)

        // 5. Console ✅
        console.log(longNames);
    } catch (error) {
        console.log('Something went wrong:', error.message);
    }
}

getUsers();