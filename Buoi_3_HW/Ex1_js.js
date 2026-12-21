function myFunction1() {
    var a = parseFloat(document.getElementById('text_1').value);
    var b = parseFloat(document.getElementById('text_2').value);
    var year = parseInt(document.getElementById('select').value, 10);

    // Kiểm tra điểm nhập vào
    if (isNaN(a) || isNaN(b) || a < 0 || a > 10 || b < 0 || b > 10) {
        document.getElementById('result').value = "";
        showResult("Vui long nhap diem tu 0 den 10", "red");
        return;
    }

    var k;
    switch (year) {
        case 1:
            k = (a + b * 2) / 3;
            break;
        case 2:
            k = (a * 2 + b * 3) / 5;
            break;
        case 3:
            k = (a * 3 + b * 4) / 7;
            break;
    }

    document.getElementById('result').value = k.toFixed(2);

    if (k >= 9) {
        showResult("Hoc sinh gioi", "red");
    } else if (k >= 7) {
        showResult("Hoc sinh kha", "blue");
    } else if (k >= 5) {
        showResult("Hoc sinh trung binh", "yellow");
    } else {
        showResult("Hoc sinh yeu", "black");
    }
}

function showResult(text, color) {
    var display = document.getElementById('display');
    display.innerHTML = text;
    display.style.color = color;
}

function myFunction2() {
    document.getElementById('text_1').value = "";
    document.getElementById('text_2').value = "";
    document.getElementById('select').selectedIndex = 0;
    document.getElementById('result').value = "";
    document.getElementById('display').innerHTML = "";
}
