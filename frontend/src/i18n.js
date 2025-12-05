import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      brand: 'Airbnb Clone',
      nav: {
        login: 'Login',
        signup: 'Sign Up',
      },
      login: {
        title: 'Login',
        email: 'Email',
        password: 'Password',
        submit: 'Login',
        helper: 'New here?',
        helperCta: 'Create an account',
      },
      signup: {
        title: 'Sign Up',
        name: 'Name',
        email: 'Email',
        password: 'Password',
        role: 'Role',
        submit: 'Create account',
        helper: 'Already have an account?',
        helperCta: 'Login',
        roles: {
          guest: 'Guest',
          host: 'Host',
        },
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

