document.addEventListener('DOMContentLoaded', () => {
    const UNIT_PRICE = 29900;

    const pageSubtitle = document.getElementById('page-subtitle');
    const qtyInput = document.getElementById('qty-input');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const subtotalPriceEl = document.getElementById('subtotal-price');
    const totalPriceEl = document.getElementById('total-price');
    const buyerNameInput = document.getElementById('buyer-name');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const checkoutForm = document.getElementById('checkout-form');
    const completeModal = document.getElementById('complete-modal');
    const completeSummary = document.getElementById('complete-summary');

    // URL 파라미터(?mode=cart) 확인
    const params = new URLSearchParams(window.location.search);
    const isCartMode = params.get('mode') === 'cart';

    if (isCartMode) {
        pageSubtitle.textContent = '장바구니 목록 및 주문 결제';
    }

    // 로그인된 사용자가 있으면 수령인 이름 자동 채우기
    const loggedInUser = localStorage.getItem('dudal_user');
    if (loggedInUser) {
        buyerNameInput.value = loggedInUser;
    }

    // 초기 수량 설정 (장바구니에서 왔고 담긴 수량이 있으면 반영)
    const savedCartCount = parseInt(localStorage.getItem('dudal_cart_count') || '0', 10);
    let quantity = (isCartMode && savedCartCount > 0) ? savedCartCount : 1;

    function formatWon(num) {
        return `${num.toLocaleString('ko-KR')}원`;
    }

    function updatePriceUI() {
        qtyInput.value = quantity;
        const total = UNIT_PRICE * quantity;
        subtotalPriceEl.textContent = formatWon(total);
        totalPriceEl.textContent = formatWon(total);
    }

    qtyMinus.addEventListener('click', () => {
        if (quantity > 1) {
            quantity -= 1;
            updatePriceUI();
        }
    });

    qtyPlus.addEventListener('click', () => {
        if (quantity < 99) {
            quantity += 1;
            updatePriceUI();
        }
    });

    // 장바구니 비우기 버튼
    clearCartBtn.addEventListener('click', () => {
        localStorage.setItem('dudal_cart_count', '0');
        quantity = 1;
        updatePriceUI();
        alert('장바구니가 비워졌습니다. (기본 1개 수량으로 초기화)');
    });

    // 결제 완료 처리
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const buyerName = buyerNameInput.value.trim();
        const address = document.getElementById('buyer-address').value.trim();
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        const totalAmount = formatWon(UNIT_PRICE * quantity);

        // 메인 페이지 마이페이지 연동용 최근 주문 기록 저장 & 장바구니 초기화
        const orderRecord = `On-the-way 체스보드 ${quantity}개 (${totalAmount})`;
        localStorage.setItem('dudal_last_order', orderRecord);
        localStorage.setItem('dudal_cart_count', '0');

        completeSummary.innerHTML = `
            <strong>${buyerName}</strong>님, 주문이 정상 접수되었습니다.<br>
            상품: On-the-way 체스보드 × ${quantity}개<br>
            결제금액: <strong style="color:#9ece3b;">${totalAmount}</strong> (${paymentMethod})<br>
            배송지: ${address}
        `;
        completeModal.classList.remove('hidden');
    });

    updatePriceUI();
});