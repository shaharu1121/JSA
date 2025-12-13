// // in ra màn hình
// console.log("Hello World");

// // Khai báo biến
// // let <tên biến> = <giá trị>
// // let age = 20

// // Kiểu dữ liệu là gì?
// // integer : Số nguyên thuộc Z
// // float : Số phập phân thuộc Q
// // string: chuỗi "Lam" 'Phu' , '2 khang'
// // boolean: True False
// // list : Danh sách
// // let danhSachLopJSA09 = []
// // null && undefined && "":
// // "": rỗng được coi là có giá trị
// // null:
// // [1,2,3,5,6,4,7,4] : tìm số 9 : undefined
// // object: Đối tượng {key: value}
// // let danhSachLopJSA09_1 = {"key": []}

// // Toán tử (Operation) : cộng trừ nhân chia
// let name = "Binh"
// let age = 20
// console.log(age + 5)
// console.log(age - 5);
// console.log(age * 5);console.log(age / 5);
// console.log(name)

// // đặt tên biến : caml case myFullName
// let isPrimeNumber = false // sử dụng trong boolean

// // for loop
// // for (start, end, step)
// for(let abc = 0 ; abc <= 10; abc++){
//     console.log(abc)
// }
// let danhSachLopJSA09 = ["Lam", "Phu", "Phu Khang", "Minh Khang"]
// // danhSachLopJSA09.length : độ dài của mảng
// // i : vị trí trong danh sách
// // tên danhSachLopJSA09[i] : lấy ra giá trị trong danh sách
// for (let i = 0; i < danhSachLopJSA09.length; i++){
//     console.log(danhSachLopJSA09[i])
// }

// console.log(danhSachLopJSA09[0]) // Lam
// console.log(danhSachLopJSA09[1]) // Phu
// console.log(danhSachLopJSA09[2]) // Phu Khang
// console.log(danhSachLopJSA09[3]) // Minh Khang

// // Bài 1: Khai báo 2 biến
// // Khai báo biến name và age, sau đó in ra "Tên: ..., Tuổi: ...".

// // Bài 2: Tính tổng 2 số
// // Cho 2 số a và b. Hãy in ra tổng của chúng.

// // Bài 3: Chuẩn hoá chuỗi
// // Nhập một chuỗi. In ra chuỗi viết hoa hết
// // (<string>.toUpperCase()).
// // (string>.toLowerCase()) viết thường hết

// // Bài 5: In 1 → n
// // Input: 5
// // Output: 1 2 3 4 5
// let n = 5
// for (let i = 1; i <= n; i++){
//     console.log(i)
// }
// // Bài 6: Tính tổng 1 → n
// // Input: 5
// // Output: 15

// // Bài 7: Tính tích 1 → n
// // 1 * 2 * 3 * ... * n

// // Bài 8: In bảng cửu chương
// // Nhập n, in bảng nhân n.

// /////////////////////// function: tái sử dụng code  //////////////////
// // 1. không trả về, không tham số
// // function <tên hàm> (){
// //      <code>
// // VD:
// function sayHello(){
//     console.log("Hello world!!")
// }
// sayHello()

// // 2. Có trả về, không tham số
// // function <tên hàm> (){
// //      <code>
// //      return <value>
// // VD
// function getRandomNumber(){
//     return Math.random() // trả về số ngẫu nhiên
//     // return "Hi! My name is Binh"
//     // return 1
// }

// let numberRandom = getRandomNumber()
// console.log(numberRandom)

// // 3. Không trả về, có tham số
// // function <tên hàm> (<tham số>){
// //      <code>
// // VD
// function printName(abc){
//     console.log("ten: ", abc) // abc: local variable
// }
// let name_1 = "Binh"
// printName(name_1)

// // 4. Có trả về, có tham số
// // function <tên hàm> (<tham số>){
// //      <code>
// //      return <value>
// function sumTwoNumber(a,b){
//     return a+b
// }
// let result = sumTwoNumber(5,7)
// console.log(result)

// ///////////////////////// ES6+ : vài nâng cao ////////////////////
// let numberTest = 5
// console.log("number: " + numberTest + " belong to integer")
// console.log(`Number ${numberTest} belong to integer`) // recom

// // function hello(name){
// //     console.log(`hello ${name}`)
// //     console.log(`hello ${name}`);
// // }
// // let hello = hello("Binh")

// let hello = (name, age) => `hello ${name} ${age}`;
// console.log(hello("Binh", 20))

/////////////////////////// Buổi 2 ///////////////////////
// // alert: hiển thị hộp thoại
// alert("Hello World")

// // prompt: hiển thị hộp thoại nhập liệu
// prompt("Nhập tên của bạn: ")

// // confirm: hiển thị hộp thoại xác nhận
// confirm("Bạn có chắc chắn muốn xóa không?")

// Thực hành bài tập list + alert + prompt + confirm
let danhSachString = ["apple", "cherry", "banna"];
// set local storage: ghi vào data
// localStorage.setItem("products", JSON.stringify(danhSachString)) // JS xuống DB: stringify()

// đọc list trên html
let data = localStorage.getItem("products");
document.getElementById("products").innerHTML = data
  ? JSON.parse(data)
  : ["apple", "cherry", "banna"]; // lấy từ DB lên JS: parse()
// document.getElementById("products").innerHTML = danhSachString.join("\n");

// add product
document.getElementById("addProduct").onclick = () => {
  let newItem = prompt("Nhập tên sản phẩm mới: ");
  if (newItem) {
    danhSachString.push(newItem); // đẩy thêm phẩn tử mới vào trong mảng
    localStorage.setItem("products", JSON.stringify(danhSachString));
    let data = localStorage.getItem("products");
    document.getElementById("products").innerHTML = JSON.parse(data);
  }
};

// edit product
document.getElementById("editProduct").onclick = () => {
  let stringEdit = prompt("nhập tên cần sửa: ");
  for (let i = 0; i < danhSachString.length; i++) {
    if (danhSachString[i] === stringEdit) {
      let stringNew = prompt("nhập tên sản phẩm mới: ");
      danhSachString[i] = stringNew;
      document.getElementById("products").innerHTML = danhSachString;
    }
  }
};

//delete
// string.splice(start, deleteCount, item1, ...)
document.getElementById("deleteProduct").onclick = () => {
  let stringDelete = prompt("nhập tên cần xóa: ");
  for (let i = 0; i < danhSachString.length; i++) {
    if (danhSachString[i] === stringDelete) {
      danhSachString.splice(i, 1); // vị trí i , xoá 1 lần //
      document.getElementById("products").innerHTML = danhSachString;
    }
  }
};

///////////////////////////////////////// Buổi 4 : CROD.và DOM  /////////////////////////////////////////
// LUYỆN TẬP LOCALSTORAGE //
// GHI DỮ LIỆU VÀO localStorage//
// Cú pháp : localStorage.setItem("key", "value")
localStorage.setItem("username", "Nguyễn Ngọc Lâm");
// read dữ liệu từ localStorage//
// Cú pháp : localStorage.getItem("key")
let username = localStorage.getItem("username");
console.log("username from localStorage: ", username); // in ra "Nguyễn Ngọc Lâm sigma rizzler"
// ghi html JSON.parse()//
document.getElementById("username").innerHTML = username;

// XÓA DỮ LIỆU TRONG localStorage//
// Cú pháp : localStorage.removeItem("key")
// localStorage.removeItem("username");

// XÓA TOÀN BỘ DỮ LIỆU TRONG localStorage//
// Cú pháp : localStorage.clear()
// localStorage.clear();
// luyện tập localStorage //
//let favoriteColor = ["red", "blue", "green"];

let favoriteColor = ["red", "blue", "green"];
localStorage.setItem("colors", JSON.stringify(favoriteColor));
let data2 = localStorage.getItem("colors");
console.log("favorite colors from localStorage: ", data2);
// ghi html JSON.parse()//
document.getElementById("colors").innerHTML = JSON.parse(data2);

//thêm màu sắc yêu thích//
document.getElementById("addColor").onclick = () => {
  let newColor = document.getElementById("newColor").value;
  if (newColor) {
    favoriteColor.push(newColor); // đẩy thêm phần tử mới vào trong mảng
    localStorage.setItem("colors", JSON.stringify(favoriteColor));
    let colors = localStorage.getItem("colors");
    document.getElementById("colors").innerHTML = JSON.parse(colors);
  } else {
    alert("Vui lòng nhập màu sắc!");
  }
};

//xoá màu sắc yêu thích//
document.getElementById("deleteColors").onclick = () => {
  let deleteColor = document.getElementById("newColor").value;
  let dataFromLocalStorage = localStorage.getItem("colors");
  let danhSachColorFromLocalStorage = JSON.parse(dataFromLocalStorage);
  for (let i = 0; i < danhSachColorFromLocalStorage.length; i++) {
    if (danhSachColorFromLocalStorage[i] === deleteColor) {
      danhSachColorFromLocalStorage.splice(i, 1); // vị trí i , xoá 1 lần //
      localStorage.setItem(
        "colors",
        JSON.stringify(danhSachColorFromLocalStorage)
      );
      let data = localStorage.getItem("colors");
      document.getElementById("colors").innerHTML = JSON.parse(data);
    }
  }
};
// dom - document object model  in JS//

let text1 = document.getElementById("text1");
text1.innerText = "Hello from JS";
text1.style.color = "red";
text1.style.fontSize = "30px";
text1.style.backgroundColor = "yellow";
text1.style.padding = "10px";
text1.style.borderRadius = "5px";
text1.style.textAlign = "center";
text1.style.fontWeight = "bold";
text1.style.fontFamily = "Arial, sans-serif";
text1.style.border = "2px solid black";
// change text
document.getElementById("changeText").onclick = () => {
  let textButton = document.getElementById("changeText");
  textButton.innerText = "adihals;johxa;ohlaoph;ao;chlxãnihoa;ljípcuha";
  textButton.style.backgroundColor = "green";
  textButton.style.color = "white";
  textButton.style.padding = "15px";
  textButton.style.borderRadius = "10px";
  textButton.style.fontSize = "20px";
};
