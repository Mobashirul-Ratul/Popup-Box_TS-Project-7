const subBtn = document.getElementById('btn') as HTMLButtonElement;

subBtn.addEventListener(`click`, () => {
  (document.querySelector('.popup') as HTMLDivElement).classList.add('addStyle');
});
(document.getElementById('okBtn') as HTMLButtonElement).addEventListener(`click`, () => {
   (document.querySelector('.popup') as HTMLDivElement).classList.remove(
     'addStyle',
   );
});
