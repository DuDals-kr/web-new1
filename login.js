document.addEventListener('DOMContentLoaded', () => {
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const statusMsg = document.getElementById('status-msg');

    const STORAGE_KEY = 'dudal_members';

    // 기본 테스트 계정이 없으면 초기화
    function getMembers() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            const defaultMembers = [
                { id: 'dudal', pw: '1234', name: 'DuDal', joinedAt: '2026-12-01' }
            ];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultMembers));
            return defaultMembers;
        }
        return JSON.parse(raw);
    }

    function saveMembers(members) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    }

    function showStatus(text, type) {
        statusMsg.textContent = text;
        statusMsg.className = `status-msg ${type}`;
    }

    function clearStatus() {
        statusMsg.textContent = '';
        statusMsg.className = 'status-msg';
    }

    // 탭 전환 함수
    function switchMode(mode) {
        clearStatus();
        if (mode === 'signup') {
            tabSignup.classList.add('active');
            tabLogin.classList.remove('active');
            signupForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
        } else {
            tabLogin.classList.add('active');
            tabSignup.classList.remove('active');
            loginForm.classList.remove('hidden');
            signupForm.classList.add('hidden');
        }
    }

    // URL 파라미터(?mode=signup) 확인하여 초기 탭 설정
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'signup') {
        switchMode('signup');
    }

    tabLogin.addEventListener('click', () => switchMode('login'));
    tabSignup.addEventListener('click', () => switchMode('signup'));

    // 회원가입 처리
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value.trim();
        const id = document.getElementById('signup-id').value.trim();
        const pw = document.getElementById('signup-pw').value;
        const pwConfirm = document.getElementById('signup-pw-confirm').value;

        if (pw !== pwConfirm) {
            showStatus('비밀번호와 비밀번호 확인이 일치하지 않습니다.', 'error');
            return;
        }

        const members = getMembers();
        if (members.some(m => m.id === id)) {
            showStatus('이미 사용 중인 아이디입니다. 다른 아이디를 입력해 주세요.', 'error');
            return;
        }

        const today = new Date().toISOString().slice(0, 10);
        members.push({ id, pw, name, joinedAt: today });
        saveMembers(members);

        signupForm.reset();
        switchMode('login');
        document.getElementById('login-id').value = id;
        showStatus(`회원가입이 완료되었습니다! (${name}님) 이제 로그인해 주세요.`, 'success');
    });

    // 로그인 처리
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('login-id').value.trim();
        const pw = document.getElementById('login-pw').value;

        const members = getMembers();
        const found = members.find(m => m.id === id && m.pw === pw);

        if (!found) {
            showStatus('아이디 또는 비밀번호가 올바르지 않습니다.', 'error');
            return;
        }

        // 현재 로그인 사용자 저장 후 메인 페이지로 이동
        localStorage.setItem('dudal_user', found.name);
        showStatus(`${found.name}님 환영합니다! 공방 메인으로 이동합니다...`, 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 700);
    });
});