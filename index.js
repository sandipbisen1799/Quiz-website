const questions =[
  {
    question:"which is largest animal is in the world",
    answers:[
      {text:"shark",correct: false},
        {text:"Blue whale",correct: true},
          {text:"cat",correct: false},
        {text:"dog",correct: false}
    ]
  },
   {
    question:"what  is the national bird  of india",
    answers:[
      {text:"peacock",correct: true},
        {text:"parrot",correct: false},
          {text:"sparrow",correct: false},
        {text:"crow",correct: false}
    ]
  }, {
    question:"what is  capital of the india",
    answers:[
      {text:"bhopal",correct: false},
        {text:"delhi ",correct: true},
          {text:"pune",correct: false},
        {text:"mumbai",correct: false}
    ]
  }, {
    question:"what  is the  national animal  of india",
    answers:[
      {text:"lion",correct: false},
        {text:"cow",correct:false},
          {text:"tiger",correct: true},
        {text:"dog",correct: false}
    ]
  }
]


const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn")

let currentQuestionIndex=0;
let score=0;
function startQuiz(){
  currentQuestionIndex=0;
  score=0
 
  
  showQuestion();
}
function showQuestion(){
  resetstate();
  let currentQuestion= questions[currentQuestionIndex];
  let questionNo= currentQuestionIndex+1;
  questionElement.innerHTML=questionNo+"."+currentQuestion.question
  currentQuestion.answers.forEach(answer=>{
    const button= document.createElement("button")
    button.innerHTML=answer.text;
    button.classList.add('btn');
    answerButtons.appendChild(button);
    if(answer.correct){
      button.dataset.correct=answer.correct;

    }
    button.addEventListener("click",selectAnswers)

  })
  
}
function selectAnswers(e){

  const selectbtn=e.target;
  const iscorrect=selectbtn.dataset.correct==="true"
  if(iscorrect){
    selectbtn.classList.add("correct");
    score++;

  }
  else{
    selectbtn.classList.add("incorrect")
  }
  Array.from(answerButtons.children).forEach(button=>{
    if(button.dataset.correct==="true"){
      button.classList.add("correct");
      
    }
    button.disabled="true";
    nextButton.style.display="block";

  })
}
nextButton.addEventListener("click",()=>{
  if(currentQuestionIndex<questions.length)
{
  handlebutton();
}
else{
  startQuiz();
}
})
function showScore(){
  resetstate();
questionElement.innerHTML=`You score ${score}out of ${questions.length}`
nextButton.innerHTML="play again"
nextButton.style.display="block"
}
function handlebutton(){
  currentQuestionIndex++;
  if(currentQuestionIndex<questions.length)
  {
    showQuestion();
  }
  else{
    showScore()
  }
}
startQuiz();
function resetstate(){
    nextButton.style.display="none"
    while(answerButtons.firstChild){
      answerButtons.removeChild(answerButtons.firstChild)
    }
  }