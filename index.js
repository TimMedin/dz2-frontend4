
const slider = document.querySelector('.slider__input');
const image = document.querySelector('.slider__image');

const changeImageSize = _.debounce((value) => {
  image.style.width = value + 'px';
}, 200);

slider.addEventListener('input', (e) => {
  changeImageSize(e.target.value);
});

const box = document.getElementById('box');

const moveBox = _.debounce((x, y) => {
  box.style.transform = `translate(${x}px, ${y}px)`;
}, 1);

document.addEventListener('mousemove', (e) => {
  moveBox(e.clientX, e.clientY);
});
