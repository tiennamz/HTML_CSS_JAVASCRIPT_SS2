let bookName =prompt("Nhap ten sach");
let bookStatus =prompt("Nhap tinh trang sach(có sẵn hay đã mượn)").trim().toLowerCase();
let publish =+prompt("Nhap nam xuat ban");
let bookCurrent = new Date().getFullYear();

if(bookStatus==="có sẵn" && publish>= bookCurrent-5){
    console.log("Sách này mới và có sẵn để mượn")
}else if(bookStatus==="đã mượn" && publish >= bookCurrent-10){
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
}else if(bookStatus==="đã mượn" && publish<= bookCurrent-10){
    console.log("Sách này đã mượn và khá cũ");
    
}else if(bookStatus==="có sẵn" && publish<=bookCurrent-5){
    console.log("Sách này có sẵn nhưng đã lâu năm");
    
}