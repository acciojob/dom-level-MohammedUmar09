//your JS code here. If required.
let n=0;
let element = document.getElementById("level");

	while(element.parentElement){
		n++;
		element = element.parentElement;
	}
		alert(`The level of the element is: ${n}`);
