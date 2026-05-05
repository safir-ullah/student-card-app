function makeCard() {

    let name = document.getElementById("name").value;
    let father = document.getElementById("father").value;
    let school = document.getElementById("school").value;
    let id = document.getElementById("id").value;

    document.getElementById("showName").innerHTML = name;
    document.getElementById("showFather").innerHTML = father;
    document.getElementById("schoolText").innerHTML = school;
    document.getElementById("showId").innerHTML = id;

    let file = document.getElementById("photo").files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function () {
            document.getElementById("showPic").src = reader.result;
        }

        reader.readAsDataURL(file);
    }
}

function downloadCard() {

    let card = document.getElementById("studentCard");

    html2canvas(card).then(function(canvas) {

        let link = document.createElement("a");
        link.download = "student-card.png";
        link.href = canvas.toDataURL();
        link.click();

    });
}