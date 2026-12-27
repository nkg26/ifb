function insertLinks(){
		let E = document.getElementById('my-links');
    if(E){
      E.innerHTML = `<div> <a href="https://nkg26.github.io/NE">Home</div>
                      <div style="display:block;"> Webp images </div>`;
    }
}

function showWebpPage_V01(P){
	if(P['version'] === '1.0'){
     insertLinks();
    
		let html='';	
		let A = P['img-numbers']; // note: here ;
		for(let i=0;i<A.length;i++){
			let url = "https://nkg26.github.io/ifb/res/tmp-webp-01/"+A[i]+".webp";
			html += `<img src='${url}' />`;
		}
		document.getElementById('images').innerHTML=html;
	}
}
