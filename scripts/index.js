const userYear = document.querySelector('#user_year');
const userMonth = document.querySelector('#user_month');
const userDay = document.querySelector('#user_day');
const bDayBtn = document.querySelector('#bday_btn');
const errorMsg = document.querySelectorAll('.error_msg');
console.log(userMonth, bDayBtn);

//태어난 달을 입력 안하고 버튼 클릭하면
//error_msg2 출력하기
bDayBtn.addEventListener('click', function(){
    //태어난 달의 값이 빈문자열이면 콘솔실행
    //userMonth == '';
    //if(userMonth)console.log('입력');
    //태어난 연도,달,날의 값이 빈문자열이면 에러메시지실행
    if(userYear.value=='') msg_func(1, 'block');
    else msg_func(1);
    if(userMonth.value=='') msg_func(2, 'block');
    else msg_func(2);
    if(userDay.value=='') msg_func(3, 'block');
    else msg_func(3);
});

//반복 목적함수 (이벤트 밖)
function msg_func (index, value='none'){
    return errorMsg[index].style.display= value;
}