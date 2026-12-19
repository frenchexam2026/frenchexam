/* Oral Builder course bonus: full-course buyers get the Oral Builder PDF free until 15 March 2027.
   After that date, every element with data-after-bonus switches back to its Notes-only wording. */
(function(){
  if (new Date() < new Date('2027-03-16T00:00:00Z')) return;
  function run(){
    document.querySelectorAll('[data-after-bonus]').forEach(function(el){ el.innerHTML = el.getAttribute('data-after-bonus'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
