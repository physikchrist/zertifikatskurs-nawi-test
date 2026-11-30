(function(){
const KEY='nawi-planungsmatrix-v1';
const fields=[...document.querySelectorAll('[data-matrix-field]')];
const status=document.getElementById('save-status');
function payload(){const d={version:1,savedAt:new Date().toISOString(),fields:{}};fields.forEach(x=>d.fields[x.dataset.matrixField]=x.value);return d}
function show(msg){if(status){status.textContent=msg;setTimeout(()=>{if(status.textContent===msg)status.textContent=''},2600)}}
function save(){localStorage.setItem(KEY,JSON.stringify(payload()));show('Lokal gespeichert.');}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');fields.forEach(x=>{if(d.fields&&Object.hasOwn(d.fields,x.dataset.matrixField))x.value=d.fields[x.dataset.matrixField]});if(d.fields)show('Lokalen Stand geladen.')}catch(e){show('Gespeicherter Stand konnte nicht gelesen werden.')}}
function clearAll(){if(confirm('Alle lokal eingetragenen Inhalte dieser Matrix löschen?')){localStorage.removeItem(KEY);fields.forEach(x=>x.value='');show('Lokale Einträge gelöscht.')}}
function exportFile(){const blob=new Blob([JSON.stringify(payload(),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='nawi-planungsmatrix.json';a.click();URL.revokeObjectURL(a.href);show('Sicherung heruntergeladen.');}
function importFile(file){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.fields)throw Error();fields.forEach(x=>{if(Object.hasOwn(d.fields,x.dataset.matrixField))x.value=d.fields[x.dataset.matrixField]});save();show('Sicherung importiert.')}catch(e){show('Datei ist keine gültige Matrix-Sicherung.')}};r.readAsText(file)}
document.getElementById('matrix-save')?.addEventListener('click',save);
document.getElementById('matrix-export')?.addEventListener('click',exportFile);
document.getElementById('matrix-clear')?.addEventListener('click',clearAll);
document.getElementById('matrix-print')?.addEventListener('click',()=>window.print());
document.getElementById('matrix-import')?.addEventListener('change',e=>{if(e.target.files[0])importFile(e.target.files[0]);e.target.value=''});
fields.forEach(x=>x.addEventListener('input',()=>{clearTimeout(x._t);x._t=setTimeout(save,500)}));
load();
})();