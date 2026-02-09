function markscalcy() {
    var mathMarkscalcy = document.getElementById("mathMarks").value;
    var urdMarkscalcy = document.getElementById("urdMarks").value;
    var engMarkscalcy = document.getElementById("engMarks").value;
    var computerMarkscalcy = document.getElementById("computerMarks").value;
    var phyMarkscalcy = document.getElementById("phyMarks").value;

    if (mathMarkscalcy == '' || urdMarkscalcy == '' || engMarkscalcy == '' || computerMarkscalcy == '' || phyMarkscalcy == '') {
        Swal.fire({
            title: "Error",
            text: "Fill all input values",
            icon: "error",
            theme: "dark"
        });
        return;
    } else if ((mathMarkscalcy < 0 || mathMarkscalcy > 100) || (urdMarkscalcy < 0 || urdMarkscalcy > 100) || (engMarkscalcy < 0 || engMarkscalcy > 100) || (computerMarkscalcy < 0 || computerMarkscalcy > 100) || (phyMarkscalcy < 0 || phyMarkscalcy > 100)) {
        Swal.fire({
            title: "Error",
            text: "Marks cannot be less than 0 or more than 100",
            icon: "error",
            theme: "dark"
        });
        return;
    }

    var obtained = (parseInt(mathMarkscalcy) || 0) + (parseInt(urdMarkscalcy) || 0) + (parseInt(engMarkscalcy)||0) + (parseInt(computerMarkscalcy)||0) + (parseInt(phyMarkscalcy)||0);
    document.getElementById("obt").innerHTML = obtained;

    var percentage = obtained * 100 / 500;
    document.getElementById("perc").innerHTML = percentage;

    var grade = "N";
    if (percentage >= 80) {
        grade = "A+"
    } else if (percentage >= 70) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else if (percentage >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }
    document.getElementById("grd").innerHTML = grade;

    var remarks = "";
    switch (grade) {
        case "A+":
            remarks = "Excellent performance! The student has demonstrated a deep understanding of the subject matter.";
            break;
        case "A":
            remarks = "Very good work. The student's consistent effort has resulted in a high level of achievement.";
            break;
        case "B":
            remarks = "Good job. The student has a solid grasp of the concepts and has met all the core requirements.";
            break;
        case "C":
            remarks = "Fair result. While the student has passed, there are specific areas where more focus and study are needed.";
            break;
        case "D":
            remarks = "Poor performance. The student has barely met the minimum requirements and should seek additional support.";
            break;
        default:
            remarks = "Fail. The required standards were not met. The student should repeat the subject.";
    }
    document.getElementById("rem").innerHTML = remarks;
    
    Swal.fire({
        title: "Success",
        text: "Results calculated",
        icon: "success",
        theme: "dark"
    });
} 


const inputIds = document.querySelectorAll("#mathMarks, #urdMarks, #engMarks, #computerMarks, #phyMarks");

inputIds.forEach(input => {
    input.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
             event.preventDefault();
            markscalcy();
        }
    });
});