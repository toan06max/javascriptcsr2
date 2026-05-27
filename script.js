// ==========================================
// 1. SỰ KIỆN ONLOAD & TỰ ĐỘNG THÊM TABINDEX
// ==========================================
window.onload = function() {
    console.log("Trang web đã tải xong hoàn toàn!");
    addTabindex(); // Gọi hàm tự động thêm tabindex
};

function addTabindex() {
    // Lấy danh sách tất cả 6 ảnh nhỏ có class là 'preview'
    var images = document.querySelectorAll(".preview");
    
    console.log("Tìm thấy " + images.length + " hình ảnh để xử lý.");
    
    // Vòng lặp for duyệt qua từng ảnh để gán thuộc tính tabindex
    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Đã thêm thuộc tính tabindex='0' cho ảnh thứ " + (i + 1));
    }
}

// ==========================================
// 2. CÁC HÀM XỬ LÝ SỰ KIỆN HOVER / FOCUS
// ==========================================
function upDate(previewPic) {
    // Console.log để debug và chứng minh sự kiện có chạy với người chấm
    console.log("Sự kiện kích hoạt thành công!");
    console.log("Alt text của ảnh: " + previewPic.alt);
    console.log("Source ảnh: " + previewPic.src);
    
    var imageDiv = document.getElementById("image");
    
    // Thay đổi chữ thành alt text của ảnh đang chọn
    imageDiv.innerHTML = previewPic.alt;
    
    // Thay đổi background image thành đường dẫn ảnh đang chọn
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    console.log("Người dùng rời chuột hoặc bỏ focus phím Tab.");
    
    var imageDiv = document.getElementById("image");
    
    // Đưa background-image về lại trạng thái rỗng ban đầu
    imageDiv.style.backgroundImage = "url('')";
    
    // Đưa chữ hiển thị về lại nội dung mặc định ban đầu
    imageDiv.innerHTML = "Hover over an image below to display here.";
}