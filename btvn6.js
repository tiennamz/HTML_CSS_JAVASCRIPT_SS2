let bookName =prompt("Nhap ten sach");
let person = prompt("Nhap ten nguoi muon");
let bookStatus =prompt("Nhap tinh trang sach(có sẵn hay đã mượn, không có sẵn)").trim().toLowerCase();
let dateBorrow = +prompt("So ngay muon");
let isCard = prompt("Ban co the chu(có/không").trim().toLowerCase();

if(bookStatus==="có sẵn" && isCard==="có"){
    console.log("Chúc mừng, bạn có thể mượn sách này");
}else if(bookStatus==="đã mượn" && dateBorrow<=30){
    if(isCard==="có"){
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    }else{
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
}else if(bookStatus==="không có sẵn" ){
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}else if(dateBorrow>30){
    console.log("Đang bo sung sach");
    
}else{
    console.log("Thông tin không hợp lệ");
    
}
