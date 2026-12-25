/* Original inline script 1 */
function o(){var e=document.getElementById(location.hash.slice(1));if(e&&e.tagName==="DETAILS"){e.open=true;e.scrollIntoView()}}addEventListener("hashchange",o);o()

/* Original inline script 2 */
(function(){var r=document.getElementById('resume');r.addEventListener('change',function(){var x=r.files[0],m='';if(x&&!/\.(pdf|docx?)$/i.test(x.name))m='Attach a PDF or Word file.';else if(x&&x.size>5*1024*1024)m='The file is larger than 5 MB. Attach a smaller file.';r.setCustomValidity(m);if(m)r.reportValidity()})})();

/* Original inline script 3 */
(function(){var j=document.getElementById('aj'),l=document.getElementById('al');function c(){l.setCustomValidity(j.value&&l.value&&+l.value<+j.value?'Last working year cannot be earlier than the year of joining.':'')}j.addEventListener('input',c);l.addEventListener('input',c)})();
