document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('newsletterForm');

  if (!form) return;

  // Helper: show error
  function showError(inputId, errorId) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) input.classList.add('is-error');
    if (error) error.classList.add('is-visible');
  }

  // Helper: hide error
  function hideError(inputId, errorId) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) input.classList.remove('is-error');
    if (error) error.classList.remove('is-visible');
  }

  // Helper: clear all errors
  function clearAllErrors() {
    hideError('fullName', 'fullNameError');
    hideError('email', 'emailError');
    hideError('phone', 'phoneError');

    // Interest error (no input to highlight)
    var interestError = document.getElementById('interestError');
    if (interestError) interestError.classList.remove('is-visible');
  }

  // ---- Real-time clearing on input ----
  var fullNameInput = document.getElementById('fullName');
  var emailInput = document.getElementById('email');
  var phoneInput = document.getElementById('phone');

  if (fullNameInput) {
    fullNameInput.addEventListener('input', function () {
      hideError('fullName', 'fullNameError');
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', function () {
      hideError('email', 'emailError');
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      hideError('phone', 'phoneError');
    });
  }

  // ---- Checkbox change clears interest error ----
  var interestCheckboxes = document.querySelectorAll('input[name="interests"]');
  interestCheckboxes.forEach(function (cb) {
    cb.addEventListener('change', function () {
      var interestError = document.getElementById('interestError');
      if (interestError) interestError.classList.remove('is-visible');
    });
  });

  // ---- Form Submit Handler ----
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearAllErrors();

    var isValid = true;

    // =========================================
    // VALIDATION 1: Full name must not be empty
    // =========================================
    var fullName = document.getElementById('fullName').value;
    if (fullName.trim().length === 0) {
      showError('fullName', 'fullNameError');
      isValid = false;
    }

    // =========================================
    // VALIDATION 2: Email must contain '@'
    // =========================================
    var email = document.getElementById('email').value;
    if (email.indexOf('@') === -1) {
      showError('email', 'emailError');
      isValid = false;
    }

    // =========================================
    // VALIDATION 3: Email must have a dot after '@'
    // =========================================
    if (isValid || email.indexOf('@') !== -1) {
      var atIndex = email.indexOf('@');
      if (atIndex !== -1) {
        var domainPart = email.substring(atIndex + 1);
        if (domainPart.indexOf('.') === -1) {
          showError('email', 'emailError');
          isValid = false;
        }
      }
    }

    // =========================================
    // VALIDATION 4: Phone must contain only digits
    //   (if provided — uses character loop, NO regex)
    // =========================================
    var phone = document.getElementById('phone').value.trim();
    if (phone.length > 0) {
      var phoneIsNumeric = true;
      for (var i = 0; i < phone.length; i++) {
        var charCode = phone.charCodeAt(i);
        // Allow digits (0-9) only — char codes 48-57
        if (charCode < 48 || charCode > 57) {
          phoneIsNumeric = false;
          break;
        }
      }
      if (!phoneIsNumeric) {
        showError('phone', 'phoneError');
        isValid = false;
      }
    }

    // =========================================
    // VALIDATION 5: At least one interest selected
    // =========================================
    var checkedInterests = document.querySelectorAll('input[name="interests"]:checked');
    if (checkedInterests.length === 0) {
      var interestError = document.getElementById('interestError');
      if (interestError) interestError.classList.add('is-visible');
      isValid = false;
    }

    // ---- If all validations pass ----
    if (isValid) {
      // Gather form data
      var selectedInterests = [];
      checkedInterests.forEach(function (cb) {
        selectedInterests.push(cb.value);
      });

      var selectedFrequency = document.querySelector('input[name="frequency"]:checked');
      var frequency = selectedFrequency ? selectedFrequency.value : 'Weekly';

      // Log data for debugging
      console.log('Form submitted:', {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone,
        interests: selectedInterests,
        frequency: frequency,
      });

      // Show success modal
      var modal = document.getElementById('successModal');
      if (modal) {
        modal.classList.add('is-visible');

        // Auto-close after 3 seconds
        setTimeout(function () {
          modal.classList.remove('is-visible');
        }, 3000);

        // Close on overlay click
        modal.addEventListener('click', function (ev) {
          if (ev.target === modal) {
            modal.classList.remove('is-visible');
          }
        });

        // Close on button click
        var closeBtn = document.getElementById('modalCloseBtn');
        if (closeBtn) {
          closeBtn.addEventListener('click', function () {
            modal.classList.remove('is-visible');
          });
        }
      }

      // Reset form
      form.reset();
    }
  });
});
