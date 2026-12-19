
$(function () {

    // Mobile Navigation Menu
    $('.menu-toggle').on('click', function () {

        $('.nav-links').toggleClass('open');

        const expanded =
            $(this).attr('aria-expanded') === 'true';

        $(this).attr(
            'aria-expanded',
            String(!expanded)
        );

    });


    // Highlight Active Navigation Link
    const current =
        location.pathname.split('/').pop() || 'index.html';

    $('.nav-links a').each(function () {

        if ($(this).attr('href') === current) {
            $(this).addClass('active');
        }

    });


    // Display Current Year
    $('.year').text(new Date().getFullYear());


    // Print Resume
    $('[data-print]').on('click', function () {

        window.print();

    });


    // Contact Form Submission
    $('#contactForm').on('submit', async function (event) {

        event.preventDefault();

        const form = this;
        const sendBtn = $('#sendBtn');
        const thankYouMessage = $('#thankYouMessage');
        const formError = $('#formError');

        sendBtn.prop('disabled', true);
        sendBtn.text('Sending...');
        formError.text('');

        try {

            const response = await fetch(
                'https://formsubmit.co/ajax/chandanam095@gmail.com',
                {
                    method: 'POST',
                    body: new FormData(form),
                    headers: {
                        'Accept': 'application/json'
                    }
                }
            );

            const result = await response.json();

            if (
                response.ok &&
                (
                    result.success === true ||
                    result.success === 'true'
                )
            ) {

                // Hide Contact Form
                $('#contactForm').hide();

                // Display Thank You Message
                thankYouMessage.show();

            } else {

                throw new Error(
                    result.message || 'Message could not be sent.'
                );

            }

        } catch (error) {

            // Display Error Message
            console.error('Contact form error:', error);

            formError.text(
                'Message could not be sent. Please try again.'
            );

            sendBtn.prop('disabled', false);
            sendBtn.text('Send Message');

        }

    });

});
