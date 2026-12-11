
document.addEventListener('DOMContentLoaded', () => {

  // console.log('TEST.JS RUN');

  const testElement = document.querySelector('.TEST');

  // console.log('TEST ELEMENT', testElement);


  const string = 'test string';
  const num = 2030;
  const bool = true;
  const arr = [string, num, bool];
  const obj = {
    string,
    num,
    bool,
    arr,
    getString: function () {
      return this.string
    },
  };


  localStorage.setItem('test', JSON.stringify(obj));

  const ls = JSON.parse(localStorage.getItem('test'));

  ls.string = 'NEW STRING';


  console.log('obj n1', obj);
  console.log('obj n2', ls);

}, { once: true });
