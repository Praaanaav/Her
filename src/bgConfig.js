// import edinburghBg from '../assets/img/ch-1.jpg';
import edinburghBg from '../assets/img/chh1.jpg';
import cafe from '../assets/img/cafe.png';
import libraryDoor from '../assets/img/door.jpg';

/* =========================================
   Background image configuration
   =========================================
   Replace `src` values with your photograph paths. Leave `null` to keep
   the temporary colored background until you provide each image.
   ========================================= */

export const bgConfig = {
  chapter1: {
    src: edinburghBg, // your provided photograph
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '55%',
    parallaxStrength: 20,
    tempColor: '#242320', // dark charcoal
  },

  chapter2: {
    src: cafe, // e.g. '/assets/library-interior.jpg' — add your library photo here
    doorSrc: libraryDoor,
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '45%',
    parallaxStrength: 15,
    tempColor: '#2A2722', // dark wood tones
  },

  chapter3: {
    src: null,
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '50%',
    parallaxStrength: 0,
    tempColor: '#8E7962',
  },

  chapter4: {
    src: null,
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '50%',
    parallaxStrength: 0,
    tempColor: '#071426',
  },

  chapter5: {
    src: null,
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '50%',
    parallaxStrength: 0,
    tempColor: '#b59a79',
  },

  chapter6: {
    src: null,
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '50%',
    parallaxStrength: 0,
    tempColor: '#10131d',
  },

  chapter7: {
    src: null,
    focalX: '50%',
    focalY: '50%',
    focalXMobile: '50%',
    focalYMobile: '50%',
    parallaxStrength: 0,
    tempColor: '#705b46',
  },
};

export const getChapterBg = (chapter) => bgConfig[chapter] || bgConfig.chapter1;
