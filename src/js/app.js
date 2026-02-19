const { createApp } = Vue;

function randomBase32(length = 24) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let s = '';
  for (let i = 0; i < length; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

createApp({
  data() {
    return {
      mobileMenuOpen: false,
      heroTitle: 'Welcome to CTRACS',
      heroSubtitle: 'Your solution for modern digital experiences. Built with precision and care.',
      currentYear: new Date().getFullYear(),
      features: [
        { icon: '◆', title: 'Quality First', text: 'We prioritize quality in every aspect of our work, ensuring reliable and scalable solutions.' },
        { icon: '◇', title: 'Innovation', text: 'Leveraging cutting-edge technology to deliver forward-thinking solutions.' },
        { icon: '○', title: 'Support', text: 'Dedicated support team ready to help you succeed at every step.' }
      ],
      // Auth modal: '', 'signUpChoice', 'signUpNormal', 'emailValidation', 'signUpElevated', 'otpRegistration', 'success', 'login'
      authModal: '',
      normalForm: {
        firstName: '',
        lastName: '',
        middleName: '',
        email: '',
        dateOfBirth: '',
        address: '',
        password: '',
        confirmPassword: ''
      },
      elevatedForm: {
        firstName: '',
        lastName: '',
        middleName: '',
        email: '',
        dateOfBirth: '',
        address: '',
        office: '',
        userRole: '',
        officeRank: '',
        password: '',
        confirmPassword: '',
        authorizationKey: ''
      },
      showNormalPassword: false,
      showNormalConfirm: false,
      showElevatedPassword: false,
      showElevatedConfirm: false,
      emailOtpCode: '',
      elevatedOtpCode: '',
      loginMemberType: 'normal',
      loginForm: { email: '', password: '', googleOtp: '' },
      showLoginPassword: false,
      elevatedOtpSetupKey: '',
      elevatedOtpQrDataUrl: '',
      signupDropdownOpen: false,
      loginDropdownOpen: false,
      profileDropdownOpen: false,
      isLoggedIn: false,
      currentUser: null,
      registeredMemberType: null
    };
  },
  mounted() {
    const self = this;
    document.addEventListener('click', function closeDropdowns(e) {
      if (!e.target.closest('[data-dropdown]')) {
        self.signupDropdownOpen = false;
        self.loginDropdownOpen = false;
        self.profileDropdownOpen = false;
      }
    });
  },
  watch: {
    authModal(val) {
      document.body.style.overflow = val ? 'hidden' : '';
    }
  },
  methods: {
    toggleMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
      document.body.style.overflow = this.mobileMenuOpen ? 'hidden' : '';
    },
    closeMenu() {
      this.mobileMenuOpen = false;
      document.body.style.overflow = '';
    },
    toggleSignupDropdown() {
      this.loginDropdownOpen = false;
      this.signupDropdownOpen = !this.signupDropdownOpen;
    },
    toggleLoginDropdown() {
      this.signupDropdownOpen = false;
      this.loginDropdownOpen = !this.loginDropdownOpen;
    },
    openModal(which) {
      this.signupDropdownOpen = false;
      this.loginDropdownOpen = false;
      this.profileDropdownOpen = false;
      this.authModal = which;
      if (which === 'otpRegistration' && !this.elevatedOtpQrDataUrl && this.elevatedOtpSetupKey) {
        this.generateElevatedOtpQr();
      }
    },
    closeAuthModal() {
      this.authModal = '';
      this.emailOtpCode = '';
      this.elevatedOtpCode = '';
      this.elevatedOtpSetupKey = '';
      this.elevatedOtpQrDataUrl = '';
      this.registeredMemberType = null;
    },
    submitNormalSignUp() {
      if (this.normalForm.password !== this.normalForm.confirmPassword) {
        alert('Passwords do not match.');
        return;
      }
      this.authModal = 'emailValidation';
    },
    resendEmailOtp() {
      alert('Verification code resent to your email.');
    },
    verifyEmailOtp() {
      if (!this.emailOtpCode.trim()) {
        alert('Please enter the verification code.');
        return;
      }
      this.registeredMemberType = 'normal';
      this.authModal = 'success';
    },
    submitLogin() {
      if (this.loginMemberType === 'elevated' && !this.loginForm.googleOtp.trim()) {
        alert('Please enter your Google OTP.');
        return;
      }
      const email = this.loginForm.email.trim();
      const namePart = email.split('@')[0];
      const displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1).replace(/[._]/g, ' ');
      this.currentUser = {
        email,
        memberType: this.loginMemberType,
        displayName,
        initials: (namePart[0] + (namePart[1] || '')).toUpperCase()
      };
      this.isLoggedIn = true;
      this.closeAuthModal();
    },
    logout() {
      this.isLoggedIn = false;
      this.currentUser = null;
      this.profileDropdownOpen = false;
    },
    submitElevatedSignUp() {
      if (this.elevatedForm.password !== this.elevatedForm.confirmPassword) {
        alert('Passwords do not match.');
        return;
      }
      this.elevatedOtpSetupKey = randomBase32(24);
      this.elevatedOtpQrDataUrl = '';
      this.authModal = 'otpRegistration';
      this.$nextTick(() => this.generateElevatedOtpQr());
    },
    generateElevatedOtpQr() {
      if (!this.elevatedOtpSetupKey || this.elevatedOtpQrDataUrl) return;
      const otpauth = `otpauth://totp/CTRACS:${encodeURIComponent(this.elevatedForm.email || 'elevated')}?secret=${this.elevatedOtpSetupKey}&issuer=CTRACS`;
      this.elevatedOtpQrDataUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(otpauth);
    },
    copyOtpSetupKey() {
      if (!this.elevatedOtpSetupKey) return;
      navigator.clipboard.writeText(this.elevatedOtpSetupKey).then(() => {
        alert('Setup key copied to clipboard.');
      }).catch(() => {});
    },
    checkElevatedOtp() {
      if (!this.elevatedOtpCode.trim()) {
        alert('Please enter the OTP code from your authenticator app.');
        return;
      }
      this.registeredMemberType = 'elevated';
      this.authModal = 'success';
    },
    goToLoginAfterSuccess() {
      if (this.registeredMemberType) {
        this.loginMemberType = this.registeredMemberType;
      }
      this.authModal = 'login';
    }
  }
}).mount('#app');
