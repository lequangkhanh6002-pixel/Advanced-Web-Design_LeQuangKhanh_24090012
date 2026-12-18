// 5 hàng, mỗi hàng 10 hình vuông
for (var i = 0; i < 5; i++) {
    for (var j = 0; j < 10; j++) {
        document.write("<div class='square'></div>");
    }
    // xuống dòng
    document.write("<div style='clear:both'></div>");
}
