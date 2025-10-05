const cart = [];
const cartEl = document.getElementById('cart');
function render(){
cartEl.innerHTML = `<strong>カート</strong><div>${cart.map(i=>`• ${i}`).join('<br>')||'空です'}</div>`;
}
addEventListener('click',(e)=>{
const id = e.target?.dataset?.id; if(!id) return;
cart.push(id); render();
});
render();