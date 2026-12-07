document.addEventListener('DOMContentLoaded', () => {
    // 1. 로그인 상태 및 장바구니 수량 동기화 (localStorage 활용)
    const authBox = document.getElementById('auth-box');
    const cartBadge = document.getElementById('cart-badge');
    const addCartBtn = document.getElementById('add-cart-btn');
    const mypageBtn = document.getElementById('mypage-btn');

    function updateHeaderUI() {
        const loggedInUser = localStorage.getItem('dudal_user');
        if (loggedInUser) {
            authBox.innerHTML = `
                <span style="color:#9ece3b;">${loggedInUser}님</span>
                <span class="divider">|</span>
                <a href="#" id="logout-link">로그아웃</a>
            `;
            document.getElementById('logout-link').addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('dudal_user');
                showToast('로그아웃 되었습니다.');
                updateHeaderUI();
            });
        } else {
            authBox.innerHTML = `
                <a href="login.html">로그인</a>
                <span class="divider">|</span>
                <a href="login.html?mode=signup">회원가입</a>
            `;
        }

        const cartCount = parseInt(localStorage.getItem('dudal_cart_count') || '0', 10);
        cartBadge.textContent = cartCount;
    }

    // 2. 토스트 알림 출력 함수
    function showToast(message) {
        const toast = document.getElementById('toast-msg');
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2400);
    }

    // 3. 장바구니 담기 버튼 이벤트
    addCartBtn.addEventListener('click', () => {
        const currentCount = parseInt(localStorage.getItem('dudal_cart_count') || '0', 10);
        const nextCount = currentCount + 1;
        localStorage.setItem('dudal_cart_count', String(nextCount));
        cartBadge.textContent = nextCount;
        showToast(`장바구니에 'On-the-way 체스보드'가 담겼습니다! (총 ${nextCount}개)`);
    });

    // 4. 마이페이지 버튼 안내
    mypageBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const user = localStorage.getItem('dudal_user');
        const lastOrder = localStorage.getItem('dudal_last_order');
        if (!user) {
            showToast('마이페이지는 로그인 후 이용할 수 있습니다.');
        } else if (lastOrder) {
            showToast(`${user}님의 최근 주문: ${lastOrder}`);
        } else {
            showToast(`${user}님 환영합니다! 아직 주문 내역이 없습니다.`);
        }
    });

    // 5. 왼쪽 플로팅 목차 ScrollSpy (현재 보고 있는 섹션 자동 강조)
    const tocLinks = document.querySelectorAll('.toc-link');
    const sectionIds = ['top', 'about-chess', 'product-gallery', 'game-rules', 'purchase'];

    function onScrollSpy() {
        const scrollPos = window.scrollY + 220;
        let currentId = 'top';

        for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (el && el.offsetTop <= scrollPos) {
                currentId = id;
            }
        }

        tocLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.target === currentId);
        });
    }

    window.addEventListener('scroll', onScrollSpy);
    updateHeaderUI();
});
