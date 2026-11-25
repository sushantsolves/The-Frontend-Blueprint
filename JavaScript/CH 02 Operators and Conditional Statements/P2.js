/*
! Q: give grades to the student according to their marks.
80-100 -- A
60-80 -- B
40-60 -- C
<40 -- FAIL
*/

let score = prompt("Enter your score:");

if(score >=80 && score<=100){
    console.log("Grade A");
}
else if(score<80 && score >=60){
    console.log("Grade B");
}
else if(score<60 && score >=40){
    console.log("Grade C");
}else if(score<40 && score >=0){
    console.log("Grade C");
}else{
    console.log("OUT OF RANGE");
}