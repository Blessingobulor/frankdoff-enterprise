$(document).ready(function () {
    /**
     * 1. VARIABLES & SELECTORS
     */
    const $hamburger = $('#hamburger');
    const $navMenu = $('#nav-menu');
    const $body = $('body');
    const $mainHeader = $('#main-header');
    const $promoModal = $('#discount-modal');
    const $bulkModal = $('#bulk-modal');
    const whatsappNumber = "2347068204587";

    /**
     * 2. MOBILE NAVIGATION LOGIC
     */
    const toggleMenu = () => {
        $hamburger.toggleClass('active');
        $navMenu.toggleClass('active');
        $body.toggleClass('no-scroll');
    };

    $hamburger.on('click', toggleMenu);

    // Close menu when a link is clicked
    $('.nav-links a').on('click', function () {
        if ($navMenu.hasClass('active')) toggleMenu();
    });

    /**
     * 3. SCROLL EFFECTS (Sticky Header & Reveal Animations)
     */
    const handleScrollEffects = () => {
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();

        // Sticky Header
        $mainHeader.toggleClass('sticky', scrollTop > 50);

        // Reveal Animation Logic
        $('.service-card, .hero-content, .section-title, .product-grid, .hero-image, .product-card').each(function () {
            const $this = $(this);
            const elementTop = $this.offset().top;
            const triggerPoint = 150;

            if (scrollTop + windowHeight > elementTop + triggerPoint) {
                $this.addClass('reveal');
            }
        });
    };

    $(window).on('scroll', handleScrollEffects);
    handleScrollEffects();

    /**
     * 4. SMOOTH ANCHOR SCROLLING
     */
    $('a[href^="#"]').on('click', function (e) {
        const target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });

    /**
     * 5. CATEGORY FILTERING
     */
    $('.filter-btn').on('click', function () {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        const category = $(this).data('category');
        if (typeof renderProducts === "function") {
            renderProducts(category);
        }
    });

    /**
     * 6. PROMO MODAL LOGIC (Jumia Style)
     */
    setTimeout(() => {
        // sessionStorage.removeItem('cv_promo_seen'); // For Testing
        if (!sessionStorage.getItem('cv_promo_seen')) {
            $promoModal.css('display', 'flex').hide().fadeIn(500, function () {
                $(this).addClass('show');
            });
        }
    }, 2500);

    const closePromo = () => {
        $promoModal.removeClass('show');
        setTimeout(() => {
            $promoModal.fadeOut(300);
            sessionStorage.setItem('cv_promo_seen', 'true');
        }, 400);
    };

    $('#close-promo').on('click', closePromo);
    
    $promoModal.on('click', function (e) {
        if (e.target === this) closePromo();
    });

    $('#claim-deal').on('click', function (e) {
        e.preventDefault();
        const text = `Hello Computer Village! I want to claim the *PROMO SLASH PRICE* deal.%0A%0A` +
                     `*Product:* Special Flash Sale Accessories%0A` +
                     `*Original Price:* ₦25,000%0A` +
                     `*Promo Slash Price:* ₦18,500%0A%0A` +
                     `Is this offer still available?`;
        
        sessionStorage.setItem('cv_promo_seen', 'true');
        window.location.href = `https://wa.me/${whatsappNumber}?text=${text}`;
    });

    /**
     * 7. BULK ORDER LOGIC (Multi-Item)
     */
    // Open/Close
    $('#bulk-order-trigger').on('click', () => {
        $bulkModal.css('display', 'flex').hide().fadeIn(300).addClass('show');
    });

    $('#close-bulk-modal').on('click', () => {
        $bulkModal.removeClass('show').fadeOut(300);
    });

    // Add Row
    $('#add-more-items').on('click', function () {
        const newRow = `
            <div class="bulk-item-row" style="display: flex; gap: 5px; margin-bottom: 8px;">
                <input type="text" class="item-name" placeholder="Product Name" required style="flex: 2;">
                <input type="number" class="item-qty" placeholder="Qty" required style="flex: 1;">
                <button type="button" class="remove-item" style="background:none; border:none; color:red; cursor:pointer;"><i class="fas fa-times"></i></button>
            </div>`;
        $('#bulk-items-container').append(newRow);
    });

    // Remove Row
    $(document).on('click', '.remove-item', function () {
        $(this).closest('.bulk-item-row').remove();
    });

    // Form Submission
    $('#bulk-order-form').on('submit', function (e) {
        e.preventDefault();

        const name = $('#bulk-name').val();
        const location = $('#bulk-location').val();
        const method = $('#bulk-delivery').val();
        let productList = "";

        $('.bulk-item-row').each(function (index) {
            const pName = $(this).find('.item-name').val();
            const pQty = $(this).find('.item-qty').val();
            productList += `${index + 1}. ${pName} (Qty: ${pQty})%0A`;
        });

        const message = `*📦 NEW MULTI-ITEM BULK ORDER*%0A%0A` +
                        `*Customer:* ${name}%0A` +
                        `*Location:* ${location}%0A` +
                        `*Method:* ${method}%0A%0A` +
                        `*Requested Items:*%0A${productList}%0A` +
                        `Please provide a total wholesale quote.`;

        window.location.href = `https://wa.me/${whatsappNumber}?text=${message}`;
    });
});