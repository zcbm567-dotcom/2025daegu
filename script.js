
// 문제 정답 체크용 변수
let solved = {
    board: false,
    computer: false,
    clock: false,
    speaker: false
};

// 각 문제의 정답 숫자
const answerNumbers = {
    board: '1',
    computer: '4',
    clock: '2',
    speaker: '4'
};

// 카운트업 애니메이션 함수
function animateCountUp(key, value) {

        c.style.opacity = '0.85';
        c.style.transform = `rotate(${Math.random()*360}deg)`;
        c.style.transition = 'top 1.2s cubic-bezier(.4,2,.6,1), transform 1.2s';
        confetti.appendChild(c);
        setTimeout(() => {
            c.style.top = (60+Math.random()*30)+'vh';
            c.style.transform += ` scale(${0.7+Math.random()*0.7})`;
        }, 10);
    }
    setTimeout(()=>{ confetti.innerHTML = ''; }, 1600);
// ...existing code...

function showAnswer(key) {
    animateCountUp(key, answerNumbers[key]);
    playFanfare();
}

// 팝업 생성 함수
function showDropdownPopup({question, options, correct, onCorrect, onWrong, solvedMsg}) {
    let popupBg = document.getElementById('popup-bg');
    if (!popupBg) {
        popupBg = document.createElement('div');
        popupBg.id = 'popup-bg';
        popupBg.style.display = 'flex';
        document.body.appendChild(popupBg);
    } else {
        popupBg.style.display = 'flex';
    }
    popupBg.innerHTML = `<div id="popup">
        <div style="margin-bottom:18px;">${question}</div>
        <select id="popup-select" style="font-size:1.1em;padding:6px 12px;border-radius:8px;width:80%;">
            <option value="">선택하세요</option>
            ${options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
        </select>
        <div style="margin-top:22px;">
            <button id="popup-ok">확인</button>
            <button id="popup-cancel">닫기</button>
        </div>
    </div>`;
    document.getElementById('popup-ok').onclick = function() {
        const val = document.getElementById('popup-select').value;
        if (!val) return;
        if (val === correct) {
            popupBg.style.display = 'none';
            if (onCorrect) onCorrect();
        } else {
            alert('틀렸습니다.');
            if (onWrong) onWrong();
        }
    };
    document.getElementById('popup-cancel').onclick = function() {
        popupBg.style.display = 'none';
    };
}

// 칠판 문제
document.getElementById('board').onclick = function() {
    if (solved.board) {
        showDropdownPopup({
            question: '이미 푼 문제입니다! 숫자 1을 얻었습니다.',
            options: ['확인'],
            correct: '확인',
            onCorrect: () => {}
        });
        return;
    }
    showDropdownPopup({
        question: '칠판 문제: 2 + 2 = ?',
        options: ['3', '4', '5', '6'],
        correct: '4',
        onCorrect: function() {
            alert('정답입니다! 숫자 1을 얻었습니다.');
            solved.board = true;
            showAnswer('board');
        }
    });
};

// 컴퓨터 문제
document.getElementById('computer').onclick = function() {
    if (solved.computer) {
        showDropdownPopup({
            question: '이미 푼 문제입니다! 숫자 4를 얻었습니다.',
            options: ['확인'],
            correct: '확인',
            onCorrect: () => {}
        });
        return;
    }
    showDropdownPopup({
        question: '컴퓨터 문제: 컴퓨터의 첫 발명가는 누구일까요? (한글로)',
        options: ['앨런 튜링', '찰스 배비지', '빌 게이츠', '스티브 잡스'],
        correct: '찰스 배비지',
        onCorrect: function() {
            alert('정답입니다! 숫자 4를 얻었습니다.');
            solved.computer = true;
            showAnswer('computer');
        }
    });
};

// 시계 문제
document.getElementById('clock').onclick = function() {
    if (solved.clock) {
        showDropdownPopup({
            question: '이미 푼 문제입니다! 숫자 2를 얻었습니다.',
            options: ['확인'],
            correct: '확인',
            onCorrect: () => {}
        });
        return;
    }
    showDropdownPopup({
        question: '시계 문제: 3시 방향은 몇 도일까요?',
        options: ['0', '90', '180', '270'],
        correct: '90',
        onCorrect: function() {
            alert('정답입니다! 숫자 2를 얻었습니다.');
            solved.clock = true;
            showAnswer('clock');
        }
    });
};

// 스피커 문제
document.getElementById('speaker').onclick = function() {
    if (solved.speaker) {
        showDropdownPopup({
            question: '이미 푼 문제입니다! 숫자 4를 얻었습니다.',
            options: ['확인'],
            correct: '확인',
            onCorrect: () => {}
        });
        return;
    }
    showDropdownPopup({
        question: '스피커 문제: 소리가 나는 원리는? (한글 3글자, 예: 공기진동)',
        options: ['공기진동', '빛반사', '자기장', '압력차'],
        correct: '공기진동',
        onCorrect: function() {
            alert('정답입니다! 숫자 4를 얻었습니다.');
            solved.speaker = true;
            showAnswer('speaker');
        }
    });
};

// 문 문제 (비밀번호)
document.getElementById('door').onclick = function() {
    if (solved.board && solved.computer && solved.clock && solved.speaker) {
        let popupBg = document.getElementById('popup-bg');
        if (!popupBg) {
            popupBg = document.createElement('div');
            popupBg.id = 'popup-bg';
            popupBg.style.display = 'flex';
            document.body.appendChild(popupBg);
        } else {
            popupBg.style.display = 'flex';
        }
        // 해커 스타일 비밀번호 패드 (이미지 버튼, 카운트업 달력 애니메이션)
        popupBg.innerHTML = `<div id="popup" class="pwpad-popup">
            <div class="pwpad-title">[ ACCESS PANEL ]<br><span style='font-size:0.7em;opacity:0.7;'>비밀번호 4자리를 입력하세요</span></div>
            <div id="pwpad-input" class="pwpad-input"></div>
            <div class="pwpad-pad">
                <button class="pwpad-btn"><span>1</span></button>
                <button class="pwpad-btn"><span>2</span></button>
                <button class="pwpad-btn"><span>3</span></button>
                <button class="pwpad-btn"><span>4</span></button>
                <button class="pwpad-btn"><span>5</span></button>
                <button class="pwpad-btn"><span>6</span></button>
                <button class="pwpad-btn"><span>7</span></button>
                <button class="pwpad-btn"><span>8</span></button>
                <button class="pwpad-btn"><span>9</span></button>
                <button class="pwpad-btn"><span>0</span></button>
                <button class="pwpad-btn pwpad-del"></button>
                <button class="pwpad-btn pwpad-ok"></button>
            </div>
            <div style="margin-top:18px;"><button id="popup-cancel">닫기</button></div>
        </div>`;
        let input = '';
        const inputEl = document.getElementById('pwpad-input');
        function updateInput(prevInput = '') {
            inputEl.innerHTML = '';
            for (let i = 0; i < 4; i++) {
                let digit = input[i] ? input[i] : '_';
                let span = document.createElement('span');
                span.className = 'pwpad-digit';
                if (digit !== '_' && prevInput[i] !== digit) {
                    span.classList.add('pwpad-digit-anim');
                }
                span.textContent = digit === '_' ? ' ' : digit;
                inputEl.appendChild(span);
            }
        }
        popupBg.querySelectorAll('.pwpad-btn').forEach(btn => {
            btn.onclick = function() {
                let prevInput = input;
                if (btn.classList.contains('pwpad-del')) {
                    input = input.slice(0, -1);
                    updateInput(prevInput);
                } else if (btn.classList.contains('pwpad-ok')) {
                    if (input.length === 4) {
                        if (input === '1424') {
                            popupBg.style.display = 'none';
                            playFanfare();
                            setTimeout(()=>{
                                alert('문이 열렸습니다! 탈출 성공!');
                            }, 400);
                        } else {
                            input = '';
                            updateInput(prevInput);
                            inputEl.classList.add('pwpad-wrong');
                            setTimeout(()=>inputEl.classList.remove('pwpad-wrong'), 600);
                        }
                    }
                } else {
                    if (input.length < 4) {
                        input += btn.textContent;
                        updateInput(prevInput);
                    }
                }
            };
        });
        updateInput();
        document.getElementById('popup-cancel').onclick = function() {
            popupBg.style.display = 'none';
        };
    } else {
        alert('아직 모든 문제를 풀지 않았습니다!');
    }
};