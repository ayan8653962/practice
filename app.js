 var mcqsQuestions = [
    {
        question : "JS is Easy Or Not",
        options : ["yes","no","may be","kabhi nhi"],
        answers : "b",
    },
    {
        question: "Html is Easy",
        options : ["yes","no","may be","kabhi nhi"],
        answers : "a",
    },
    {
        question: "Css is Easy",
        options : ["yes","no","may be","kabhi nhi"],
        answers : "c",
    },
];
var score = 0;
function ShowQuiz(){
    var CountScore = 100/mcqsQuestions.length;
    for(var i=0;i<mcqsQuestions.length;i++){
        var UserInput = prompt(`
            Question ${i+1} : ${mcqsQuestions[i].question} 
            a) ${mcqsQuestions[i].options[0]}
            b) ${mcqsQuestions[i].options[1]}
            c) ${mcqsQuestions[i].options[2]}
            d) ${mcqsQuestions[i].options[3]}
       `)
       if(UserInput.toLowerCase()==mcqsQuestions[i].answers){
        score = score + CountScore
       }
    }
    alert ("Your total score is " +score.toFixed(0))
}
ShowQuiz();