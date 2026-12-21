// 6 hàng (i = 0..5), mỗi hàng 11 ô (j = 0..10)
// Hàng chẵn: ô màu bạc, hàng lẻ: ô màu đỏ
for (var i = 0; i <= 5; i++) {
    for (var j = 0; j <= 10; j++) {
        if (i % 2 == 0) {
            document.write("<div class='square1'></div>");
        } else {
            document.write("<div class='square2'></div>");
        }
    }
    document.write("<div style='clear:both'></div>");
}
