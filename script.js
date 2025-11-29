// in ra màn hình dòng chữ "Hello, World!"
console.log("Hello, Woript!");
// khai báo biến
// let <tên> = <giá trị>;
// let age= 20

// kiểu dữ liệu là gì ?
//integer - số nguyên ( thuộc Z)
//float - số thập phân thuộc Q
//string - chuỗi "Lâm" 'Phú', '2 khang'
//boolean - đúng sai ( true/ false)
//list : danh sách xài nhiều
// let danhsachlopJSA09 = []
// null && undefined && " "
// " " : rỗng được coi là có giá trị "
//null :
// [1,2,3,4,5]: tìm số 9 : undefined
// object : đối tượng: ký hiệu {}
// let danhsachlopJSA09_1 ={ "key": []}
// toán tử ( operation) : cộng trừ nhân chia
let name = "Nguyễn Thiên Nga";
let age = 20;
console.log(age + 5);
console.log(age - 5);
console.log(age / 5);
console.log(age * 5);
console.log(name);

// đặt tên biến : caml case
let myFullName = "Nguyễn Thiên Nga";
// đặt tên biến : snake case
let my_full_name = "Nguyễn Thiên Nga";
// dùng được nhưng mà không phù hợp với JS , chỉ dùng cho Python thôi
let isPrimeNumber = false; // sử dụng trong boolean
// for loop
// for (star, end, step)
for (let abc = 0; abc <= 10; abc++) {
  console.log(abc);
}
// i là vị trí trong danh sách ( vị trí luôn không thay đổi ( từ 0 đến độ dài CỦA DANH SÁCH ))
//danhsachlopJSA09.length : độ dài của danh sách
let danhsachlopJSA09 = [
  "Nguyễn Thiên Nga",
  "Lâm Phú Khang",
  "Trần Minh Đức",
  "Lê Hoàng Long",
];
for (let i = 0; i < danhsachlopJSA09.length; i++) {
  console.log(danhsachlopJSA09[i]);
}

console.log(danhsachlopJSA09[0]); // nguyễn thiên nga //
console.log(danhsachlopJSA09[1]); // lâm phú khang //
console.log(danhsachlopJSA09[2]); // trần minh đức //
console.log(danhsachlopJSA09[3]); // lê hoàng long //
// bài 1 : khai báo 2 biến
// khai báo biển name và age , sau đó in ra "Tên :... , Tuổi: ..."
//bài 2 : Tính tổng 2 số
//cho 2 số a và b . Hãy in ra tổng của chúng
//bài 3 : chuẩn hoá chuỗi
// nhập 1 chuỗi . In ra chuỗi viết hoa hết (<string> . toUpperCase()).

// bài 1
let personalName = "Nguyễn Thiên Nga";
let personalAge = 20;
console.log("tên : " + personalName + ", tuổi : " + personalAge);

// bài 2
let a = 5;
let b = 10;
console.log(" tổng của a và b là : ", a + b);

// bài 3
let inputString = "nguyễn thiên nga";
console.log(inputString.toUpperCase());
// bài 5  in 1 -> n
//input:5
//output:1 2 3 4 5

//bài 6 tính tổng 1-> n
//input:5
//output:15

//bài 7:tính tích 1 -> n
//1 * 2 * 3 * ... * n

// bài 8: in bảng cửu chương
// nhập n , in bảng nhân n .

///////////////////// function : tái sử dụng code ////////////////
//1. Không trả về , không tham số
// function <tên hàm> ( ) {
// <code>
VD: function sayHello() {
  console.log("Hello World!");
}
sayHello();

//2. Trả về , không tham số
// function <tên hàm> ( ) {
// <code>
// return <value>
VD: function getRandomNumber() {
  return Math.random(); // trả về số ngẫu nhiên
  return "hy my name is nga";
}

let numberRandom = getRandomNumber();
console.log(numberRandom);
//3. không  Trả về , có tham số
// function <tên hàm> ( tham số ) {
// <code>
VD: function printMyName(name_1) {
  console.log("My name is : " + name_1); // name : local variable
}
let name_1 = "Nguyễn Thiên Nga";
printMyName(name_1);
//4. Trả về , có tham số
// function <tên hàm> ( tham số ) {
// <code>
// return <value>
VD: function sumTwoNumber(a, b) {
  return a + b;
}
let result = sumTwoNumber(a, b);
console.log("Tổng của a và b là : " + result);

//////////////////////////ES6+: vài nâng cao //////////////////////////
let numberTest = 5;
console.log("numer:" + numberTest + " belong to integer");
console.log(`number ${numberTest} belong to integer`); ////// rec xài

let Hello = (name) => `hello ${name} ${age}`; // arrow function
console.log(Hello("Nguyễn Thiên Nga", 20));
