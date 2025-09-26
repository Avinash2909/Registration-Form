$(document).ready(function() {
    // Form validation
    const pwRegex = /^(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    $('#regForm').on('submit', function(e) {
        let isValid = true;
        $('.is-invalid').removeClass('is-invalid');

        if (!$('#name').val().trim()) {
            $('#name').addClass('is-invalid');
            isValid = false;
        }
        if (!emailRegex.test($('#email').val())) {
            $('#email').addClass('is-invalid');
            isValid = false;
        }
        if (!pwRegex.test($('#password').val())) {
            $('#password').addClass('is-invalid');
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
            if (confirm('Please fix the errors and try again.')) return false;
        }
    });

    // Real-time validation and glow effect
    $('.form-control').on('focus', function() {
        $(this).css('box-shadow', '0 0 10px rgba(0, 212, 255, 0.7)');
    }).on('blur', function() {
        if (!$(this).val() || $(this).hasClass('is-invalid')) {
            $(this).css('box-shadow', 'none');
        }
    });

    $('#password').on('input', function() {
        if ($(this).val() && !pwRegex.test($(this).val())) {
            $(this).addClass('is-invalid');
        } else {
            $(this).removeClass('is-invalid');
        }
    });
});