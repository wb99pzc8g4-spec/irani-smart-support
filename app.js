'use strict';
const $=id=>document.getElementById(id);
async function init(){
 try{
  const response=await fetch('./config.json',{cache:'no-store'});
  if(!response.ok)throw Error('Configuração indisponível');
  const config=await response.json();
  const id=new URLSearchParams(location.search).get('id');
  const asset=config.equipment.find(e=>e.id===id);
  if(!asset){$('error').textContent='Equipamento não identificado. Confira o QR Code.';return;}
  $('demo').hidden=true;
  $('equipment').textContent='Balança '+asset.number;
  $('info').textContent=asset.unit+' · '+asset.sector+' · '+asset.id;
  if(asset.id==='DEMO-BAL-016')$('version').textContent='V0.1.1 · Ambiente de demonstração';
  $('formSection').hidden=false;
  const phone=String(config.phone||'');
  if(!/^[1-9][0-9]{9,14}$/.test(phone)){
   $('status').textContent='Número de suporte indisponível. Procure o TI.';
   return;
  }
  $('openTicket').disabled=false;
  $('form').addEventListener('submit',e=>{
   e.preventDefault();
   const category=$('category');
   if(!category.value||!Array.from(category.options).some(o=>o.value===category.value&&!o.disabled))return;
   const message=['*SOLICITAÇÃO DE SUPORTE TI*','','Equipamento: Balança '+asset.number,'ID: '+asset.id,'Loja: '+asset.unit,'Setor: '+asset.sector,'','Problema: '+category.value,'Informações adicionais: '+($('description').value.trim()||'Não informadas')].join('\n');
   location.href='https://wa.me/'+phone+'?text='+encodeURIComponent(message);
  });
 }catch(e){$('error').textContent='Não foi possível carregar a central. Tente novamente.';}
}
init();